import { ScoreCircle } from "./ScoreCircle";
import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";

export const ScorePreview = () => {
  return (
    <section className="py-20 border-t border-border/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-2xl sm:text-3xl font-bold font-heading mb-4">
            See What You'll Get
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            A comprehensive breakdown of your site's SEO health at a glance
          </p>
        </div>

        <div 
          className="max-w-3xl mx-auto card-gradient rounded-2xl p-8 md:p-12 border border-border/50 animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Score Circle */}
            <div className="flex-shrink-0">
              <ScoreCircle score={72} size={180} strokeWidth={12} />
            </div>

            {/* Score Breakdown */}
            <div className="flex-1 space-y-4 w-full">
              <ScoreLabel
                icon={<CheckCircle2 className="w-5 h-5 text-score-good" />}
                label="Strengths"
                count={8}
                color="good"
              />
              <ScoreLabel
                icon={<AlertTriangle className="w-5 h-5 text-score-warning" />}
                label="Needs Improvement"
                count={5}
                color="warning"
              />
              <ScoreLabel
                icon={<XCircle className="w-5 h-5 text-score-critical" />}
                label="Critical Issues"
                count={3}
                color="critical"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface ScoreLabelProps {
  icon: React.ReactNode;
  label: string;
  count: number;
  color: "good" | "warning" | "critical";
}

const ScoreLabel = ({ icon, label, count, color }: ScoreLabelProps) => {
  const bgColors = {
    good: "bg-score-good/10",
    warning: "bg-score-warning/10",
    critical: "bg-score-critical/10",
  };

  return (
    <div className={`flex items-center justify-between p-4 rounded-xl ${bgColors[color]}`}>
      <div className="flex items-center gap-3">
        {icon}
        <span className="font-medium">{label}</span>
      </div>
      <span className="text-lg font-bold font-heading">{count}</span>
    </div>
  );
};
