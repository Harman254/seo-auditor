"use client";
import { useState } from "react";
import { HeroSection } from "./components/HeroSection";
import { ScorePreview } from "./components/ScorePreview";
import { HowItWorks } from "./components/HowItWorks";
import { WhatWeCheck } from "./components/WhatWeCheck";
import { ExampleIssues } from "./components/ExampleIssues";
import { ExportSection } from "./ExportSection";
import { ProTeaser } from "./components/ProTeaser";
import { Footer } from "./components/Footer";
import { AuditResults } from "./components/AuditResults";
import { Paywall } from "./components/Paywall";
import { fetchAuditData, type AuditData } from "@/lib/audit-api";
import { Loader2, AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "./components/ui/button";

const Index = () => {
  const [showResults, setShowResults] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [auditUrl, setAuditUrl] = useState("");
  const [auditData, setAuditData] = useState<AuditData | null>(null);

  const handleAuditStart = async (url: string) => {
    setAuditUrl(url);
    setIsLoading(true);
    setShowResults(false);
    setShowPaywall(false);
    setError(null);
    
    try {
      const data = await fetchAuditData(url);
      setAuditData(data);
      setShowResults(true);
      
      // Smooth scroll to results
      setTimeout(() => {
        const resultsElement = document.getElementById("audit-results");
        if (resultsElement) {
          resultsElement.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } catch (err: any) {
      // Check if it's a paywall error
      if (err.code === "LIMIT_REACHED") {
        setShowPaywall(true);
      } else {
        const message = err.message || "Failed to analyze website";
        setError(message);
      }
      console.error("Audit failed:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <HeroSection onAuditStart={handleAuditStart} />
      
      {isLoading && (
        <div className="py-20 flex flex-col items-center justify-center gap-4 bg-secondary/5 border-y border-border/30">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
          <div className="text-center">
            <p className="font-medium">Analyzing {auditUrl}</p>
            <p className="text-sm text-muted-foreground animate-pulse mt-1">
              Fetching website data and running AI analysis...
            </p>
          </div>
        </div>
      )}

      {showPaywall && <Paywall />}

      {error && !showPaywall && (
        <div className="py-16 flex flex-col items-center justify-center gap-4 bg-destructive/5 border-y border-destructive/20">
          <AlertCircle className="w-10 h-10 text-destructive" />
          <div className="text-center max-w-md">
            <p className="font-medium text-destructive">Analysis Failed</p>
            <p className="text-sm text-muted-foreground mt-1">{error}</p>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => handleAuditStart(auditUrl)}
            className="gap-2 mt-2"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </Button>
        </div>
      )}

      {showResults && auditData && (
        <div id="audit-results" className="scroll-mt-16">
          <AuditResults 
            onBack={() => setShowResults(false)} 
            url={auditUrl} 
            data={auditData}
          />
        </div>
      )}

      <ScorePreview />
      <HowItWorks />
      <WhatWeCheck />
      <ExampleIssues />
      <ExportSection />
      <ProTeaser />
      <Footer />
    </main>
  );
};

export default Index;
