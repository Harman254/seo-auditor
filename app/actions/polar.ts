"use server";

import { polar, POLAR_PRODUCT_ID } from "@/lib/polar";

export async function createCheckout(userEmail: string, userId: string) {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    try {
        const result = await polar.checkouts.create({
            products: [POLAR_PRODUCT_ID],
            customerEmail: userEmail,
            metadata: {
                userId: userId,
            },
            successUrl: `${baseUrl}/dashboard?upgraded=true`,
        });

        return result.url;
    } catch (error) {
        console.error("Failed to create Polar checkout:", error);
        throw new Error("Failed to initialize checkout");
    }
}
