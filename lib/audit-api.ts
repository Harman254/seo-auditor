export interface AuditIssue {
    id: string;
    title: string;
    impact: "High" | "Medium" | "Low";
    description: string;
    fix: string;
}

export interface AuditCategory {
    name: string;
    score: number;
    maxScore: number;
    verdict: string;
}

export interface AuditData {
    score: number;
    categories: AuditCategory[];
    critical: AuditIssue[];
    improvements: AuditIssue[];
    passed: string[];
    suggestions: string[];
}

export interface AuditResponse {
    success: boolean;
    data: AuditData;
    meta: {
        url: string;
        analyzedAt: string;
        aiPowered: boolean;
        auditsUsed?: number;
        auditsRemaining?: number;
        tier?: string;
    };
    error?: string;
    details?: string;
    code?: string;
}

// Custom error class for paywall
class PaywallError extends Error {
    code: string;
    auditsUsed: number;
    limit: number;

    constructor(message: string, auditsUsed: number, limit: number) {
        super(message);
        this.code = "LIMIT_REACHED";
        this.auditsUsed = auditsUsed;
        this.limit = limit;
    }
}

export const fetchAuditData = async (url: string): Promise<AuditData> => {
    const response = await fetch("/api/audit", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
    });

    const result = await response.json();

    if (!response.ok) {
        // Check for paywall error
        if (result.code === "LIMIT_REACHED") {
            throw new PaywallError(result.message, result.auditsUsed, result.limit);
        }
        throw new Error(result.details || result.error || "Failed to analyze website");
    }

    if (!result.success) {
        throw new Error(result.error || "Analysis failed");
    }

    return result.data;
};
