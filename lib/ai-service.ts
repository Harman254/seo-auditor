import { google } from "@ai-sdk/google";
import { generateObject } from "ai";
import { z } from "zod";

// Schema for AI-generated SEO analysis
const SeoAnalysisSchema = z.object({
    score: z.number().min(0).max(100).describe("Overall SEO score out of 100"),
    categories: z.array(z.object({
        name: z.string(),
        score: z.number(),
        maxScore: z.number(),
        verdict: z.string(),
    })),
    critical: z.array(z.object({
        id: z.string(),
        title: z.string(),
        impact: z.enum(["High", "Medium", "Low"]),
        description: z.string(),
        fix: z.string(),
    })),
    improvements: z.array(z.object({
        id: z.string(),
        title: z.string(),
        impact: z.enum(["High", "Medium", "Low"]),
        description: z.string(),
        fix: z.string(),
    })),
    passed: z.array(z.string()),
    suggestions: z.array(z.string()),
});

export type SeoAnalysis = z.infer<typeof SeoAnalysisSchema>;

export interface WebsiteData {
    url: string;
    title: string;
    metaDescription: string;
    h1Count: number;
    h2Count: number;
    imgCount: number;
    imgWithoutAlt: number;
    internalLinks: number;
    externalLinks: number;
    hasHttps: boolean;
    loadTime?: number;
    wordCount: number;
}

export async function analyzeWebsiteWithAI(websiteData: WebsiteData): Promise<SeoAnalysis> {
    const prompt = `You are an expert SEO analyst. Analyze the following website data and provide a comprehensive SEO audit.

Website URL: ${websiteData.url}
Title: ${websiteData.title || "Missing"}
Meta Description: ${websiteData.metaDescription || "Missing"}
H1 Tags: ${websiteData.h1Count}
H2 Tags: ${websiteData.h2Count}
Images: ${websiteData.imgCount} (${websiteData.imgWithoutAlt} without alt text)
Internal Links: ${websiteData.internalLinks}
External Links: ${websiteData.externalLinks}
HTTPS: ${websiteData.hasHttps ? "Yes" : "No"}
Word Count: ${websiteData.wordCount}

Based on this data, provide:
1. An overall SEO score (0-100)
2. Category breakdown with scores for: Technical SEO (max 25), Performance (max 20), On-page SEO (max 30), Content Quality (max 15), UX & Trust (max 10)
3. Critical issues that need immediate attention (high impact)
4. Improvement suggestions (medium impact)
5. What the site is doing well (passed checks)
6. 3-5 AI-powered smart suggestions for improvement

Be specific and actionable in your recommendations. Consider real-world SEO best practices.`;

    const { object } = await generateObject({
        model: google("gemini-2.0-flash"),
        schema: SeoAnalysisSchema,
        prompt,
    });

    return object;
}

// Fallback analysis when AI is unavailable
export function generateBasicAnalysis(websiteData: WebsiteData): SeoAnalysis {
    const critical: SeoAnalysis["critical"] = [];
    const improvements: SeoAnalysis["improvements"] = [];
    const passed: string[] = [];

    let score = 50;

    // Check meta description
    if (!websiteData.metaDescription) {
        critical.push({
            id: "meta-desc",
            title: "Missing meta description",
            impact: "High",
            description: "Meta descriptions help search engines understand your page content.",
            fix: "Add a unique meta description under 160 characters.",
        });
    } else {
        passed.push("Meta description present");
        score += 8;
    }

    // Check title
    if (!websiteData.title) {
        critical.push({
            id: "title",
            title: "Missing page title",
            impact: "High",
            description: "Page titles are crucial for SEO and click-through rates.",
            fix: "Add a descriptive title tag under 60 characters.",
        });
    } else {
        passed.push("Page title present");
        score += 8;
    }

    // Check H1
    if (websiteData.h1Count === 0) {
        critical.push({
            id: "h1",
            title: "Missing H1 heading",
            impact: "High",
            description: "H1 headings help define the main topic of your page.",
            fix: "Add exactly one H1 heading to each page.",
        });
    } else if (websiteData.h1Count > 1) {
        improvements.push({
            id: "h1-multiple",
            title: "Multiple H1 headings",
            impact: "Medium",
            description: "Having multiple H1s can confuse search engines.",
            fix: "Use only one H1 per page.",
        });
        score += 3;
    } else {
        passed.push("Single H1 heading structure");
        score += 6;
    }

    // Check images
    if (websiteData.imgWithoutAlt > 0) {
        improvements.push({
            id: "alt-text",
            title: `${websiteData.imgWithoutAlt} images missing alt text`,
            impact: "Medium",
            description: "Alt text helps search engines understand images and improves accessibility.",
            fix: "Add descriptive alt text to all images.",
        });
    } else if (websiteData.imgCount > 0) {
        passed.push("All images have alt text");
        score += 5;
    }

    // Check HTTPS
    if (websiteData.hasHttps) {
        passed.push("HTTPS encryption enabled");
        score += 8;
    } else {
        critical.push({
            id: "https",
            title: "Site not using HTTPS",
            impact: "High",
            description: "HTTPS is a ranking factor and essential for user trust.",
            fix: "Install an SSL certificate and redirect HTTP to HTTPS.",
        });
    }

    // Check content length
    if (websiteData.wordCount < 300) {
        improvements.push({
            id: "content-length",
            title: "Thin content detected",
            impact: "Medium",
            description: "Pages with less than 300 words may struggle to rank.",
            fix: "Add more valuable content to reach at least 500-1000 words.",
        });
    } else {
        passed.push("Adequate content length");
        score += 5;
    }

    return {
        score: Math.min(100, score),
        categories: [
            { name: "Technical SEO", score: websiteData.hasHttps ? 20 : 10, maxScore: 25, verdict: websiteData.hasHttps ? "Good" : "Needs work" },
            { name: "Performance", score: 14, maxScore: 20, verdict: "Fair" },
            { name: "On-page SEO", score: websiteData.title && websiteData.metaDescription ? 24 : 12, maxScore: 30, verdict: websiteData.title ? "Good" : "Needs work" },
            { name: "Content Quality", score: websiteData.wordCount > 300 ? 12 : 8, maxScore: 15, verdict: websiteData.wordCount > 300 ? "Good" : "Fair" },
            { name: "UX & Trust", score: websiteData.hasHttps ? 8 : 4, maxScore: 10, verdict: websiteData.hasHttps ? "Good" : "Fair" },
        ],
        critical,
        improvements,
        passed,
        suggestions: [
            "Consider adding internal links to improve site structure",
            "Optimize images for faster loading times",
            "Add structured data markup for rich search results",
        ],
    };
}
