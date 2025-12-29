import { ScoreCircle } from "../ScoreCircle";

interface ScoreVerdictProps {
  score: number;
}

const getGrade = (score: number) => {
  if (score >= 90) return { letter: "A", label: "Excellent" };
  if (score >= 80) return { letter: "B+", label: "Great" };
  if (score >= 70) return { letter: "B", label: "Good" };
  if (score >= 60) return { letter: "C+", label: "Fair" };
  if (score >= 50) return { letter: "C", label: "Needs Work" };
  return { letter: "D", label: "Poor" };
};

const getVerdict = (score: number) => {
  if (score >= 85) return "Your site is performing excellently. Keep up the great work!";
  if (score >= 70) return "Your site is doing well, but there are clear opportunities to improve.";
  if (score >= 50) return "Your site has several issues that should be addressed soon.";
  return "Your site needs immediate attention to improve its SEO health.";
};

export const ScoreVerdict = ({ score }: ScoreVerdictProps) => {
  const grade = getGrade(score);

  return (
    <section className="text-center mb-12 md:mb-16 animate-fade-in-up">
      <div className="max-w-xl mx-auto">
        {/* Score Circle */}
        <div className="mb-6">
          <ScoreCircle score={score} size={200} strokeWidth={14} />
        </div>

        {/* Grade */}
        <div className="mb-4">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border/50">
            <span className="text-sm text-muted-foreground">Grade:</span>
            <span className="font-bold font-heading text-lg">{grade.letter}</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-foreground">{grade.label}</span>
          </span>
        </div>

        {/* Verdict */}
        <p className="text-muted-foreground text-lg max-w-md mx-auto">
          {getVerdict(score)}
        </p>
      </div>
    </section>
  );
};
