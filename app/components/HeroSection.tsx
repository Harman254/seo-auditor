
"use client";
import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ArrowRight, Zap } from "lucide-react";

interface HeroSectionProps {
  onAuditStart?: (url: string) => void;
}

// Normalize URL - add https:// if missing
const normalizeUrl = (input: string): string => {
  let url = input.trim();
  
  // Remove leading/trailing whitespace
  if (!url) return "";
  
  // If no protocol, add https://
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = `https://${url}`;
  }
  
  return url;
};

export const HeroSection = ({ onAuditStart }: HeroSectionProps) => {
  const [url, setUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedUrl = normalizeUrl(url);
    if (normalizedUrl && onAuditStart) {
      onAuditStart(normalizedUrl);
    }
  };

  return (
    <section className="relative min-h-[85vh] flex items-center">
      {/* Subtle background glow */}
      <div className="absolute inset-0 hero-glow opacity-50" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/3 rounded-full blur-3xl" />
      
      <div className="container relative z-10 mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Value Prop */}
          <div className="space-y-6 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary">
              <Zap className="w-4 h-4" />
              <span>Free SEO Analysis</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading leading-tight">
              Instant SEO Audit{" "}
              <span className="text-gradient">for Any Website</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Get a clear SEO score, identify critical issues, and learn exactly what to fix — in seconds.
            </p>

            {/* Trust Cues */}
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-score-good" />
                Used by founders, freelancers & agencies
              </span>
              <span className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-score-good" />
                No spam. No credit card.
              </span>
            </div>
          </div>

          {/* Right: URL Input */}
          <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="card-gradient rounded-2xl p-8 border border-border/50 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Enter your website URL
                  </label>
                  <Input
                    type="text"
                    placeholder="example.com"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="h-14 text-base bg-background/50 border-border focus:border-primary"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  variant="hero" 
                  size="xl" 
                  className="w-full"
                >
                  Run Free Audit
                  <ArrowRight className="w-5 h-5" />
                </Button>
                
                <p className="text-center text-sm text-muted-foreground">
                  No login required · Free for 3 audits
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
