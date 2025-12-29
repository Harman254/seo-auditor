
"use client";
import { ScoreCircle } from "../ScoreCircle";
import { TrendingUp, Award, Target } from "lucide-react";

interface AuditScoreHeroProps {
  score: number;
}

export const AuditScoreHero = ({ score }: AuditScoreHeroProps) => {
  const getVerdict = (s: number) => {
    if (s >= 85) return { grade: "A", label: "Excellent", text: "Your site is in top shape! Only minor tweaks remaining.", color: "text-score-good", bg: "bg-score-good/10" };
    if (s >= 70) return { grade: "B", label: "Good", text: "Your site is doing well, but there are clear opportunities to improve.", color: "text-score-warning", bg: "bg-score-warning/10" };
    if (s >= 50) return { grade: "C", label: "Fair", text: "A solid foundation, but several critical issues need your attention.", color: "text-score-warning", bg: "bg-score-warning/10" };
    return { grade: "F", label: "Needs Work", text: "Your site's SEO needs urgent attention to improve rankings.", color: "text-score-critical", bg: "bg-score-critical/10" };
  };

  const { grade, label, text, color, bg } = getVerdict(score);

  return (
    <div className="relative py-16 animate-fade-in-up">
      {/* Decorative background glow */}
      <div className="absolute inset-0 -z-10 hero-glow opacity-60" />
      
      <div className="text-center">
        {/* Score Circle with Glow */}
        <div className="relative inline-block mb-8">
          <div className="absolute inset-0 rounded-full blur-2xl bg-primary/20 scale-110 animate-pulse-glow" />
          <div className="relative score-ring-glow">
            <ScoreCircle score={score} size={240} strokeWidth={16} />
          </div>
        </div>
        
        {/* Grade Badge */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${bg} border border-current/20`}>
            <Award className={`w-5 h-5 ${color}`} />
            <span className={`text-lg font-bold ${color}`}>{grade}</span>
            <span className="text-sm font-medium text-foreground/70">· {label}</span>
          </div>
        </div>
        
        {/* Verdict Text */}
        <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed text-lg">
          {text}
        </p>
        
        {/* Quick Stats Row */}
        <div className="flex items-center justify-center gap-8 mt-8 pt-6 border-t border-border/30">
          <QuickStat icon={TrendingUp} label="Potential" value="+13 pts" />
          <QuickStat icon={Target} label="Top Priority" value="3 issues" />
        </div>
      </div>
    </div>
  );
};

const QuickStat = ({ icon: Icon, label, value }: { icon: any; label: string; value: string }) => (
  <div className="flex items-center gap-2 text-sm">
    <Icon className="w-4 h-4 text-primary" />
    <span className="text-muted-foreground">{label}:</span>
    <span className="font-semibold">{value}</span>
  </div>
);
