
"use client";
import { CategoryBreakdown } from "./results/CategoryBreakdown";
import { PriorityIssues } from "./results/PriorityIssues";
import { ActionSummary } from "./results/ActionSummary";
import { AISuggestions } from "./results/AISuggestions";
import { AuditFooterActions } from "./results/AuditFooterActions";
import { ScoreVerdict } from "./results/ScoreVerdict";
import { Button } from "./ui/button";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { type AuditData } from "@/lib/audit-api";

interface AuditResultsProps {
  onBack: () => void;
  url: string;
  data: AuditData;
}

export const AuditResults = ({ onBack, url, data }: AuditResultsProps) => {
  // Transform data for PriorityIssues component
  const transformedIssues = {
    critical: data.critical.map((issue, i) => ({
      id: i,
      title: issue.title,
      why: issue.description,
      impact: issue.impact.toLowerCase() as "high" | "medium" | "low",
      fix: issue.fix,
    })),
    improvements: data.improvements.map((issue, i) => ({
      id: i + 100,
      title: issue.title,
      why: issue.description,
      impact: issue.impact.toLowerCase() as "high" | "medium" | "low",
      fix: issue.fix,
    })),
    passed: data.passed.map((title, i) => ({
      id: i + 200,
      title,
      why: "",
      impact: "low" as const,
      fix: "",
    })),
  };

  return (
    <div className="relative py-16 border-t border-border/30">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/5 via-transparent to-secondary/5 -z-10" />
      
      <div className="container mx-auto px-6 max-w-5xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12 pb-6 border-b border-border/30">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onBack} 
            className="gap-2 text-muted-foreground hover:text-foreground -ml-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Clear Results
          </Button>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-muted-foreground">Analyzed:</span>
            <a 
              href={url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-semibold text-foreground hover:text-primary transition-colors"
            >
              {new URL(url).hostname}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Results Content */}
        <div className="space-y-4">
          <ScoreVerdict score={data.score} />
          <CategoryBreakdown categories={data.categories} />
          <ActionSummary currentScore={data.score} criticalCount={data.critical.length} />
          <PriorityIssues issues={transformedIssues} />
          <AISuggestions suggestions={data.suggestions} />
          <AuditFooterActions url={url} data={data} />
        </div>
      </div>
    </div>
  );
};
