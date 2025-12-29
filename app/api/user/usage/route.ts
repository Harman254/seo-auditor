import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { user } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";

export async function GET() {
    try {
        const session = await auth.api.getSession({ headers: await headers() });

        if (!session?.user) {
            return NextResponse.json({
                tier: "free",
                auditCount: 0,
                isLoggedIn: false
            });
        }

        const [userData] = await db.select().from(user).where(eq(user.id, session.user.id));

        if (!userData) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        return NextResponse.json({
            tier: userData.tier || "free",
            auditCount: userData.auditCount || 0,
            isLoggedIn: true
        });
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch usage" }, { status: 500 });
    }
}
