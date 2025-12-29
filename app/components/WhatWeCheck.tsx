import { Code2, Gauge, FileText, Type, Shield } from "lucide-react";

const categories = [
  {
    icon: Code2,
    title: "Technical SEO",
    description: "Crawlability, indexing, and site structure",
  },
  {
    icon: Gauge,
    title: "Performance",
    description: "Page speed, Core Web Vitals, and load times",
  },
  {
    icon: FileText,
    title: "On-page SEO",
    description: "Meta tags, headings, and keyword usage",
  },
  {
    icon: Type,
    title: "Content Quality",
    description: "Readability, length, and relevance",
  },
  {
    icon: Shield,
    title: "UX & Trust",
    description: "Mobile-friendliness, HTTPS, and accessibility",
  },
];

export const WhatWeCheck = () => {
  return (
    <section className="py-20 border-t border-border/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14 animate-fade-in-up">
          <h2 className="text-2xl sm:text-3xl font-bold font-heading mb-4">
            What We Check
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            A comprehensive analysis across five key areas
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 max-w-6xl mx-auto">
          {categories.map((cat, index) => (
            <div
              key={cat.title}
              className="group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="card-gradient rounded-2xl p-6 border border-border/50 h-full transition-all duration-300 hover:border-primary/30 hover:shadow-lg text-center">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <cat.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{cat.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
