import { Link2, Search, BarChart3 } from "lucide-react";

const steps = [
  {
    icon: Link2,
    step: "01",
    title: "Paste your website URL",
  },
  {
    icon: Search,
    step: "02",
    title: "We analyze SEO, performance & content",
  },
  {
    icon: BarChart3,
    step: "03",
    title: "Get a clear score and fixes",
  },
];

export const HowItWorks = () => {
  return (
    <section className="py-20 border-t border-border/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14 animate-fade-in-up">
          <h2 className="text-2xl sm:text-3xl font-bold font-heading mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground">
            Three simple steps to better SEO
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={step.step}
              className="relative group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="card-gradient rounded-2xl p-6 border border-border/50 h-full transition-all duration-300 hover:border-primary/30 hover:shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-sm font-mono text-muted-foreground">
                    {step.step}
                  </span>
                </div>
                <p className="font-medium text-foreground/90">
                  {step.title}
                </p>
              </div>
              
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-px bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
