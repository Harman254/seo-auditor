import { NextRequest, NextResponse } from "next/server";
import { fetchAndParseWebsite } from "@/lib/fetch-website";
import { analyzeWebsiteWithAI, generateBasicAnalysis, type SeoAnalysis } from "@/lib/ai-service";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { user } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";

const FREE_AUDIT_LIMIT = 3;

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { url } = body;

        if (!url) {
            return NextResponse.json(
                { error: "URL is required" },
                { status: 400 }
            );
        }

        // Check user session and audit limits
        let userId: string | null = null;
        let userTier: string = "free";
        let auditCount: number = 0;

        try {
            const session = await auth.api.getSession({ headers: await headers() });
            if (session?.user) {
                userId = session.user.id;
                // Get user tier and audit count
                const [userData] = await db.select().from(user).where(eq(user.id, userId));
                if (userData) {
                    userTier = userData.tier || "free";
                    auditCount = userData.auditCount || 0;
                }
            }
        } catch {
            // No session, anonymous user
        }

        // Enforce audit limit for free users
        if (userTier === "free" && auditCount >= FREE_AUDIT_LIMIT) {
            return NextResponse.json({
                error: "Audit limit reached",
                code: "LIMIT_REACHED",
                message: `You've used all ${FREE_AUDIT_LIMIT} free audits. Upgrade to Pro for unlimited audits!`,
                auditsUsed: auditCount,
                limit: FREE_AUDIT_LIMIT,
            }, { status: 403 });
        }

        // Fetch and parse the website
        console.log(`[Audit] Fetching website: ${url}`);
        const websiteData = await fetchAndParseWebsite(url);
        console.log(`[Audit] Parsed website data:`, {
            title: websiteData.title,
            h1Count: websiteData.h1Count,
            imgCount: websiteData.imgCount,
        });

        let analysis: SeoAnalysis;

        // Try AI analysis first, fallback to basic if unavailable
        if (process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
            try {
                console.log("[Audit] Running AI analysis...");
                analysis = await analyzeWebsiteWithAI(websiteData);
                console.log("[Audit] AI analysis complete");
            } catch (aiError) {
                console.error("[Audit] AI analysis failed, using fallback:", aiError);
                analysis = generateBasicAnalysis(websiteData);
            }
        } else {
            console.log("[Audit] No API key, using basic analysis");
            analysis = generateBasicAnalysis(websiteData);
        }

        // Increment audit count for logged-in free users
        if (userId && userTier === "free") {
            await db.update(user)
                .set({ auditCount: auditCount + 1 })
                .where(eq(user.id, userId));
        }

        return NextResponse.json({
            success: true,
            data: analysis,
            meta: {
                url: websiteData.url,
                analyzedAt: new Date().toISOString(),
                aiPowered: !!process.env.GOOGLE_GENERATIVE_AI_API_KEY,
                auditsUsed: userTier === "free" ? auditCount + 1 : undefined,
                auditsRemaining: userTier === "free" ? FREE_AUDIT_LIMIT - auditCount - 1 : undefined,
                tier: userTier,
            },
        });
    } catch (error) {
        console.error("[Audit] Error:", error);

        const message = error instanceof Error ? error.message : "Unknown error";

        return NextResponse.json(
            {
                error: "Failed to analyze website",
                details: message,
            },
            { status: 500 }
        );
    }
}
