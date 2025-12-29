"use client";
import { useState } from "react";
import { AlertTriangle, CheckCircle2, XCircle, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface Issue {
  id: number;
  title: string;
  why: string;
  impact: "high" | "medium" | "low";
  fix: string;
}

interface PriorityIssuesProps {
  issues: {
    critical: Issue[];
    improvements: Issue[];
    passed: Issue[];
  };
}

const tabs = [
  { id: "critical", label: "Critical", icon: XCircle, color: "text-score-critical" },
  { id: "improvements", label: "Improvements", icon: AlertTriangle, color: "text-score-warning" },
  { id: "passed", label: "Passed", icon: CheckCircle2, color: "text-score-good" },
] as const;

const impactColors = {
  high: "bg-score-critical/20 text-score-critical border-score-critical/30",
  medium: "bg-score-warning/20 text-score-warning border-score-warning/30",
  low: "bg-muted text-muted-foreground border-border",
};

export const PriorityIssues = ({ issues }: PriorityIssuesProps) => {
  const [activeTab, setActiveTab] = useState<"critical" | "improvements" | "passed">("critical");
  const [expandedIssue, setExpandedIssue] = useState<number | null>(null);

  const currentIssues = issues[activeTab];

  return (
    <section className="mb-12 md:mb-16 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
      <h2 className="text-xl font-bold font-heading mb-6 text-center">Issues Found</h2>

      {/* Tabs */}
      <div className="flex justify-center gap-2 mb-6">
        {tabs.map((tab) => {
          const count = issues[tab.id].length;
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all cursor-pointer",
                isActive
                  ? "bg-muted border border-border"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              <Icon className={cn("w-4 h-4", isActive && tab.color)} />
              <span>{tab.label}</span>
              <span className={cn(
                "text-xs px-2 py-0.5 rounded-full",
                isActive ? "bg-background" : "bg-muted"
              )}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Issues List */}
      <div className="max-w-2xl mx-auto space-y-3">
        {currentIssues.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No issues in this category
          </div>
        ) : (
          currentIssues.map((issue) => {
            const isExpanded = expandedIssue === issue.id;
            const isPassed = activeTab === "passed";

            return (
              <div
                key={issue.id}
                className={cn(
                  "card-gradient rounded-xl border border-border/50 overflow-hidden transition-all",
                  !isPassed && "cursor-pointer hover:border-border"
                )}
                onClick={() => !isPassed && setExpandedIssue(isExpanded ? null : issue.id)}
              >
                <div className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {activeTab === "critical" && <XCircle className="w-5 h-5 text-score-critical flex-shrink-0" />}
                    {activeTab === "improvements" && <AlertTriangle className="w-5 h-5 text-score-warning flex-shrink-0" />}
                    {activeTab === "passed" && <CheckCircle2 className="w-5 h-5 text-score-good flex-shrink-0" />}
                    <span className="font-medium">{issue.title}</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {!isPassed && (
                      <>
                        <span className={cn(
                          "text-xs px-2 py-1 rounded-full border capitalize",
                          impactColors[issue.impact]
                        )}>
                          {issue.impact}
                        </span>
                        <ChevronDown className={cn(
                          "w-4 h-4 text-muted-foreground transition-transform",
                          isExpanded && "rotate-180"
                        )} />
                      </>
                    )}
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && !isPassed && (
                  <div className="px-4 pb-4 pt-0 border-t border-border/30 mt-0">
                    <div className="pt-4 space-y-3">
                      <div>
                        <span className="text-sm text-muted-foreground">Why it matters:</span>
                        <p className="text-sm mt-1">{issue.why}</p>
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">How to fix:</span>
                        <p className="text-sm mt-1 text-primary font-medium">{issue.fix}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};
