interface Category {
  name: string;
  score: number;
  maxScore: number;
  verdict: string;
}

interface CategoryBreakdownProps {
  categories: Category[];
}

const getVerdictColor = (verdict: string) => {
  switch (verdict.toLowerCase()) {
    case "excellent":
    case "great":
    case "good":
      return "text-score-good";
    case "fair":
    case "needs work":
      return "text-score-warning";
    case "poor":
    case "critical":
      return "text-score-critical";
    default:
      return "text-muted-foreground";
  }
};

const getBarColor = (percentage: number) => {
  if (percentage >= 80) return "bg-score-good";
  if (percentage >= 60) return "bg-score-warning";
  return "bg-score-critical";
};

export const CategoryBreakdown = ({ categories }: CategoryBreakdownProps) => {
  return (
    <section className="mb-12 md:mb-16 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
      <h2 className="text-xl font-bold font-heading mb-6 text-center">Score Breakdown</h2>
      
      <div className="max-w-2xl mx-auto space-y-4">
        {categories.map((category, index) => {
          const percentage = (category.score / category.maxScore) * 100;
          
          return (
            <div 
              key={category.name}
              className="card-gradient rounded-xl p-4 border border-border/50"
              style={{ animationDelay: `${0.1 + index * 0.05}s` }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">{category.name}</span>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground">
                    {category.score} / {category.maxScore}
                  </span>
                  <span className={`text-sm font-medium ${getVerdictColor(category.verdict)}`}>
                    {category.verdict}
                  </span>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-700 ${getBarColor(percentage)}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
