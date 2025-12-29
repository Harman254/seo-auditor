import { Button } from "./components/ui/button";
import { Download, History, GitCompare, ArrowRight } from "lucide-react";

const features = [
  {
    icon: Download,
    text: "Export as PDF or Markdown",
  },
  {
    icon: History,
    text: "Track improvements over time",
  },
  {
    icon: GitCompare,
    text: "Compare multiple sites",
  },
];

export const ExportSection = () => {
  return (
    <section className="py-20 border-t border-border/30">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
          <h2 className="text-2xl sm:text-3xl font-bold font-heading mb-4">
            Download or Save Your SEO Report
          </h2>
          <p className="text-muted-foreground mb-8">
            Keep your results for reference or share with your team
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            {features.map((feature, index) => (
              <div
                key={feature.text}
                className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50 border border-border/50 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <feature.icon className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm text-foreground/90">{feature.text}</span>
              </div>
            ))}
          </div>

          <Button variant="cta" size="lg" className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            Run Your Free Audit
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};
