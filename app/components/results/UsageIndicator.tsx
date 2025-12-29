interface UsageIndicatorProps {
  remaining: number;
  total: number;
}

export const UsageIndicator = ({ remaining, total }: UsageIndicatorProps) => {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-muted-foreground">Free audits:</span>
      <span className="font-medium text-foreground">{remaining} / {total}</span>
      
      {/* Visual dots */}
      <div className="flex gap-1 ml-1">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full ${
              i < remaining ? "bg-accent" : "bg-muted"
            }`}
          />
        ))}
      </div>
    </div>
  );
};
