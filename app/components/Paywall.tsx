"use client";

import { Button } from "./ui/button";
import { Sparkles, Check, Zap, Crown } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

interface PaywallProps {
  auditsUsed?: number;
}

export const Paywall = ({ auditsUsed = 3 }: PaywallProps) => {
  const { data: session } = useSession();

  const handleUpgrade = async () => {
    if (session?.user) {
      try {
        await authClient.checkout({
          products: [process.env.NEXT_PUBLIC_POLAR_PRODUCT_ID || ""]
        });
      } catch (error) {
        toast.error("Failed to start checkout. Please try again.");
      }
    } else {
      // Should trigger auth first, but fallback to pricing page
      window.location.href = "/pricing";
    }
  };

  return (
    <div className="py-16 flex flex-col items-center justify-center gap-8 bg-gradient-to-b from-primary/5 via-background to-background border-y border-border/30">
      <div className="text-center max-w-lg">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <Crown className="w-8 h-8 text-primary" />
        </div>
        
        <h2 className="text-2xl font-bold mb-2">
          You've Used All {auditsUsed} Free Audits
        </h2>
        <p className="text-muted-foreground">
          Upgrade to Pro for unlimited audits, saved history, and priority AI analysis.
        </p>
      </div>

      <div className="bg-card border border-border/50 rounded-2xl p-8 max-w-sm w-full shadow-lg">
        <div className="flex items-baseline gap-1 mb-6">
          <span className="text-4xl font-bold">$3</span>
          <span className="text-muted-foreground">/month</span>
        </div>

        <ul className="space-y-3 mb-8">
          {[
            "Unlimited SEO audits",
            "Save & track all audits",
            "Priority AI analysis",
            "Weekly re-audit reports",
            "Export to PDF & Markdown",
          ].map((feature) => (
            <li key={feature} className="flex items-center gap-3 text-sm">
              <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 text-primary" />
              </div>
              {feature}
            </li>
          ))}
        </ul>

        <Button 
          className="w-full gap-2" 
          size="lg"
          onClick={handleUpgrade}
        >
          <Zap className="w-4 h-4" />
          Upgrade to Pro
        </Button>

        <p className="text-xs text-muted-foreground text-center mt-4">
          Cancel anytime. No questions asked.
        </p>
      </div>
    </div>
  );
};
