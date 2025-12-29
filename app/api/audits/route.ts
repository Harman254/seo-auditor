import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { audit } from "@/lib/db/schema";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { url, score, data } = body;

        if (!url || score === undefined || !data) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        // Get current session (optional - audits can be saved without user)
        let userId: string | null = null;
        try {
            const session = await auth.api.getSession({
                headers: await headers(),
            });
            userId = session?.user?.id || null;
        } catch {
            // No session, save as anonymous
        }

        // Save audit to database
        const [savedAudit] = await db.insert(audit).values({
            userId,
            url,
            score,
            data,
        }).returning();

        return NextResponse.json({
            success: true,
            audit: savedAudit,
        });
    } catch (error) {
        console.error("[Save Audit] Error:", error);
        return NextResponse.json(
            { error: "Failed to save audit" },
            { status: 500 }
        );
    }
}

export async function GET(request: NextRequest) {
    try {
        // Get current session
        const session = await auth.api.getSession({
            headers: await headers(),
        });

        if (!session?.user) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        // Get user's audits
        const userAudits = await db.query.audit.findMany({
            where: (audit, { eq }) => eq(audit.userId, session.user.id),
            orderBy: (audit, { desc }) => [desc(audit.createdAt)],
        });

        return NextResponse.json({
            success: true,
            audits: userAudits,
        });
    } catch (error) {
        console.error("[Get Audits] Error:", error);
        return NextResponse.json(
            { error: "Failed to fetch audits" },
            { status: 500 }
        );
    }
}
