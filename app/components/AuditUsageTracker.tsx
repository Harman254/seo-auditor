"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import { Loader2 } from "lucide-react";
import { UsageIndicator } from "./results/UsageIndicator";

interface UsageData {
  tier: "free" | "pro";
  auditCount: number;
  isLoggedIn: boolean;
}

export const AuditUsageTracker = () => {
  const { data: session } = useSession();
  const [usage, setUsage] = useState<UsageData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUsage = async () => {
    try {
      const res = await fetch("/api/user/usage");
      if (res.ok) {
        const data = await res.json();
        setUsage(data);
      }
    } catch (error) {
      console.error("Failed to fetch usage", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session) {
      fetchUsage();
    } else {
        setLoading(false);
    }
  }, [session]);

  if (!session || !usage || !usage.isLoggedIn) return null;

  if (usage.tier === "pro") {
    return (
      <div className="hidden md:flex items-center gap-2 text-xs font-medium px-3 py-1.5 bg-primary/10 text-primary rounded-full border border-primary/20">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
        </span>
        PRO Active
      </div>
    );
  }

  const remaining = Math.max(0, 3 - usage.auditCount);

  return (
    <div className="hidden md:block">
        <UsageIndicator remaining={3 - remaining} total={3} />
    </div>
  );
};
