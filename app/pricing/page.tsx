"use client";

import { Button } from "@/app/components/ui/button";
import { Check, Zap, Crown } from "lucide-react";
import { useSession } from "@/lib/auth-client";

export default function PricingPage() {
  const { data: session } = useSession();

  const handleUpgrade = () => {
    if (session?.user) {
      const productId = process.env.NEXT_PUBLIC_POLAR_PRODUCT_ID;
      const checkoutUrl = `https://polar.sh/checkout/${productId}?email=${encodeURIComponent(session.user.email)}&metadata[userId]=${session.user.id}&success_url=${encodeURIComponent(`${window.location.origin}/dashboard?upgraded=true`)}`;
      window.location.href = checkoutUrl;
    } else {
      // Trigger sign up flow
      window.location.href = "/?signup=true";
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-20 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
          <p className="text-xl text-muted-foreground">
            Start free, upgrade when you need more.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Free Tier */}
          <div className="border border-border/50 rounded-2xl p-8 bg-card/50">
            <h3 className="text-xl font-bold mb-2">Free</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-3xl font-bold">$0</span>
              <span className="text-muted-foreground">/forever</span>
            </div>

            <ul className="space-y-3 mb-8">
              {[
                "3 SEO audits",
                "AI-powered analysis",
                "Export to PDF & Markdown",
                "Basic recommendations",
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm">
                  <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-muted-foreground" />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>

            <Button variant="outline" className="w-full" disabled>
              Current Plan
            </Button>
          </div>

          {/* Pro Tier */}
          <div className="border-2 border-primary/30 rounded-2xl p-8 bg-gradient-to-br from-primary/5 via-card to-card relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
              <Crown className="w-3 h-3" />
              Popular
            </div>

            <h3 className="text-xl font-bold mb-2">Pro</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-3xl font-bold">$3</span>
              <span className="text-muted-foreground">/month</span>
            </div>

            <ul className="space-y-3 mb-8">
              {[
                "Unlimited SEO audits",
                "Save & track all audits",
                "Priority AI analysis",
                "Weekly re-audit reports",
                "Dashboard with history",
                "Email notifications",
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>

            <Button className="w-full gap-2" size="lg" onClick={handleUpgrade}>
              <Zap className="w-4 h-4" />
              Upgrade to Pro
            </Button>

            <p className="text-xs text-muted-foreground text-center mt-4">
              Cancel anytime. No questions asked.
            </p>
          </div>
        </div>

        <div className="text-center mt-16">
          <p className="text-sm text-muted-foreground">
            Payments securely processed by{" "}
            <a href="https://polar.sh" target="_blank" rel="noopener" className="text-primary hover:underline">
              Polar
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
