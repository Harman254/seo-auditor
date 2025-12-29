import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { user, subscription } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

// Polar webhook handler
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const event = body;

        console.log("[Polar Webhook] Received:", event.type);

        switch (event.type) {
            case "subscription.created":
            case "subscription.updated": {
                const sub = event.data;
                const userId = sub.metadata?.userId;

                if (!userId) {
                    console.error("[Polar] No userId in metadata");
                    return NextResponse.json({ error: "No userId" }, { status: 400 });
                }

                // Upsert subscription
                await db.insert(subscription).values({
                    id: sub.id,
                    userId,
                    polarSubscriptionId: sub.id,
                    polarCustomerId: sub.customer_id,
                    productId: sub.product_id,
                    status: sub.status,
                    currentPeriodStart: sub.current_period_start ? new Date(sub.current_period_start) : null,
                    currentPeriodEnd: sub.current_period_end ? new Date(sub.current_period_end) : null,
                    cancelAtPeriodEnd: sub.cancel_at_period_end || false,
                }).onConflictDoUpdate({
                    target: subscription.id,
                    set: {
                        status: sub.status,
                        currentPeriodStart: sub.current_period_start ? new Date(sub.current_period_start) : null,
                        currentPeriodEnd: sub.current_period_end ? new Date(sub.current_period_end) : null,
                        cancelAtPeriodEnd: sub.cancel_at_period_end || false,
                        updatedAt: new Date(),
                    },
                });

                // Update user tier
                if (sub.status === "active") {
                    await db.update(user).set({ tier: "pro" }).where(eq(user.id, userId));
                    console.log(`[Polar] User ${userId} upgraded to Pro`);
                }
                break;
            }

            case "subscription.canceled":
            case "subscription.revoked": {
                const sub = event.data;
                const userId = sub.metadata?.userId;

                if (userId) {
                    await db.update(subscription)
                        .set({ status: "canceled", updatedAt: new Date() })
                        .where(eq(subscription.polarSubscriptionId, sub.id));

                    await db.update(user).set({ tier: "free" }).where(eq(user.id, userId));
                    console.log(`[Polar] User ${userId} downgraded to Free`);
                }
                break;
            }
        }

        return NextResponse.json({ received: true });
    } catch (error) {
        console.error("[Polar Webhook] Error:", error);
        return NextResponse.json({ error: "Webhook error" }, { status: 500 });
    }
}
