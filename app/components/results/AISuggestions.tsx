
"use client";
import { Sparkles, Lightbulb, ArrowUpRight } from "lucide-react";

interface AISuggestionsProps {
  suggestions: string[];
}

export const AISuggestions = ({ suggestions }: AISuggestionsProps) => {
  return (
    <div className="py-10 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
      <div className="relative p-8 rounded-3xl bg-gradient-to-br from-primary/5 via-primary/3 to-transparent border border-primary/15 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        
        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Smart Suggestions</h3>
                <span className="text-[10px] font-medium uppercase tracking-wider text-primary/70">
                  AI-powered recommendations
                </span>
              </div>
            </div>
          </div>
          
          {/* Suggestions List */}
          <div className="space-y-4">
            {suggestions.map((s, i) => (
              <div 
                key={i} 
                className="group flex items-start gap-4 p-4 rounded-xl bg-background/50 border border-border/30 hover:border-primary/20 hover:bg-background transition-all duration-200"
              >
                <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <span className="text-xs font-bold text-primary">{i + 1}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-foreground/90 leading-relaxed font-medium">
                    {s}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground/50 group-hover:text-primary transition-colors shrink-0 mt-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
