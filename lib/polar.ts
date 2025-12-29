import { Polar } from "@polar-sh/sdk";

export const polar = new Polar({
    accessToken: process.env.POLAR_ACCESS_TOKEN!,
});

export const POLAR_PRODUCT_ID = process.env.NEXT_PUBLIC_POLAR_PRODUCT_ID || process.env.POLAR_PRODUCT_ID!;

export function getCheckoutUrl(userEmail: string, userId: string) {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    return `https://polar.sh/checkout/${POLAR_PRODUCT_ID}?email=${encodeURIComponent(userEmail)}&metadata[userId]=${userId}&success_url=${encodeURIComponent(`${baseUrl}/dashboard?upgraded=true`)}`;
}
