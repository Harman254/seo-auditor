
"use client";

import { TrendingUp } from "lucide-react";

interface ActionSummaryProps {
  currentScore: number;
  criticalCount: number;
}

export const ActionSummary = ({ currentScore, criticalCount }: ActionSummaryProps) => {
  // Calculate potential score improvement
  const potentialScore = Math.min(currentScore + (criticalCount * 5) + 3, 95);

  return (
    <section className="mb-12 md:mb-16 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
      <div className="max-w-2xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent/20 via-accent/10 to-transparent border border-accent/30 p-6 md:p-8">
          {/* Background glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full blur-3xl" />
          
          <div className="relative flex items-center gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            
            <div>
              <p className="text-lg font-medium">
                Fixing the top {criticalCount} issues could raise your score to{" "}
                <span className="text-accent font-bold">~{potentialScore}</span>
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Focus on critical issues first for maximum impact
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
