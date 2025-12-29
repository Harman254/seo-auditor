import { Button } from "./ui/button";
import { Infinity, Clock, FileCheck, ChevronRight } from "lucide-react";

const benefits = [
  {
    icon: Infinity,
    text: "Unlimited audits",
  },
  {
    icon: Clock,
    text: "Scheduled re-checks",
  },
  {
    icon: FileCheck,
    text: "White-label reports",
  },
];

export const ProTeaser = () => {
  return (
    <section className="py-20 border-t border-border/30">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto card-gradient rounded-2xl p-8 md:p-10 border border-primary/20 animate-fade-in-up">
          <div className="text-center">
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Pro
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading mb-6">
              Need Deeper Insights?
            </h2>

            <div className="flex flex-wrap justify-center gap-6 mb-8">
              {benefits.map((benefit) => (
                <div key={benefit.text} className="flex items-center gap-2">
                  <benefit.icon className="w-5 h-5 text-primary" />
                  <span className="text-foreground/90">{benefit.text}</span>
                </div>
              ))}
            </div>

            <Button variant="outline" size="lg">
              See Pro Features
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
