import { Zap, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

export const ProBanner = () => {
  return (
    <section className="animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
      <div className="max-w-2xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-muted/50 via-muted/30 to-transparent border border-border/50 p-6 md:p-8">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-accent/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/2 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
          
          <div className="relative flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="hidden sm:flex w-12 h-12 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 items-center justify-center">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-bold font-heading text-lg">
                  Want automatic re-checks and deeper insights?
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Unlimited audits · Scheduled monitoring · White-label reports
                </p>
              </div>
            </div>
            
            <Button variant="outline" className="gap-2 flex-shrink-0">
              See Pro Features
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
