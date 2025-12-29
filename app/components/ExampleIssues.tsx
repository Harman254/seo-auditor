import { AlertCircle } from "lucide-react";

const issues = [
  "Missing meta descriptions on key pages",
  "Large unoptimized images slowing load",
  "Weak heading structure hurting SEO",
  "Slow mobile load times (>3s)",
  "Missing alt text on images",
  "Broken internal links detected",
];

export const ExampleIssues = () => {
  return (
    <section className="py-20 border-t border-border/30">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10 animate-fade-in-up">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading mb-4">
              Issues We Commonly Find
            </h2>
            <p className="text-muted-foreground">
              Real problems that might be hurting your rankings
            </p>
          </div>

          <div className="space-y-3">
            {issues.map((issue, index) => (
              <div
                key={issue}
                className="flex items-center gap-3 p-4 rounded-xl bg-score-critical/5 border border-score-critical/20 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <AlertCircle className="w-5 h-5 text-score-critical flex-shrink-0" />
                <span className="text-foreground/90">{issue}</span>
              </div>
            ))}
          </div>

          <p className="text-center text-muted-foreground mt-8 text-sm animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            These might be affecting your site too. Run an audit to find out.
          </p>
        </div>
      </div>
    </section>
  );
};
