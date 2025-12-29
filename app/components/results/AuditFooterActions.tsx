
"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { 
  Download, FileText, Save, ChevronRight, Sparkles, FileDown, 
  Loader2, CheckCircle2, User, Mail, Lock, X 
} from "lucide-react";
import { Input } from "../ui/input";
import { type AuditData } from "@/lib/audit-api";
import { downloadMarkdown, downloadPDF } from "@/lib/generate-report";
import { signIn, signUp, useSession } from "@/lib/auth-client";

interface AuditFooterActionsProps {
  url?: string;
  data?: AuditData;
}

export const AuditFooterActions = ({ url, data }: AuditFooterActionsProps) => {
  const { data: session } = useSession();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleDownloadMarkdown = () => {
    if (url && data) {
      downloadMarkdown(url, data);
    }
  };

  const handleDownloadPDF = () => {
    if (url && data) {
      downloadPDF(url, data);
    }
  };

  const handleSaveAudit = async () => {
    if (!url || !data) return;

    // If not logged in, show auth modal
    if (!session?.user) {
      setShowAuthModal(true);
      return;
    }

    // Save to database
    setIsSaving(true);
    try {
      const response = await fetch("/api/audits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, score: data.score, data }),
      });
      
      if (response.ok) {
        setSaved(true);
      }
    } catch (error) {
      console.error("Failed to save:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleAuthSuccess = async () => {
    setShowAuthModal(false);
    // Auto-save after login
    if (url && data) {
      setIsSaving(true);
      try {
        await fetch("/api/audits", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url, score: data.score, data }),
        });
        setSaved(true);
      } catch (error) {
        console.error("Failed to save:", error);
      } finally {
        setIsSaving(false);
      }
    }
  };

  return (
    <>
      <div className="py-12 space-y-8 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
        {/* Export Options - Free! */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="relative overflow-hidden rounded-2xl p-6 border border-border/50 bg-gradient-to-br from-background via-background to-primary/5 space-y-4">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileDown className="w-4 h-4 text-primary" />
                </div>
                <h4 className="font-bold">Export Report</h4>
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                  Free
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Download your full audit as a PDF or Markdown file.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" size="sm" onClick={handleDownloadPDF} className="gap-2" disabled={!url || !data}>
                  <Download className="w-4 h-4" />
                  Download PDF
                </Button>
                <Button variant="outline" size="sm" onClick={handleDownloadMarkdown} className="gap-2" disabled={!url || !data}>
                  <FileText className="w-4 h-4" />
                  Export Markdown
                </Button>
              </div>
            </div>
          </div>

          {/* Save & Track - Triggers Auth */}
          <div className="relative overflow-hidden rounded-2xl p-6 border border-primary/20 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent space-y-4">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-primary" />
                </div>
                <h4 className="font-bold">Save & Track</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                {saved 
                  ? "Your audit is saved! Track improvements over time."
                  : "Keep this audit and monitor your site's SEO improvements."}
              </p>
              
              {saved ? (
                <div className="flex items-center gap-2 text-score-good font-medium">
                  <CheckCircle2 className="w-5 h-5" />
                  Audit Saved Successfully!
                </div>
              ) : (
                <Button 
                  className="w-full" 
                  variant="default"
                  onClick={handleSaveAudit}
                  disabled={isSaving || !url || !data}
                >
                  {isSaving ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : (
                    <Save className="w-4 h-4 mr-2" />
                  )}
                  {isSaving ? "Saving..." : "Save This Audit"}
                  {!isSaving && <ChevronRight className="w-4 h-4 ml-1" />}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* User Status & Pro Tease */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-border/30">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            {session?.user ? (
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="w-3.5 h-3.5 text-primary" />
                </div>
                <span>Signed in as <strong className="text-foreground">{session.user.email}</strong></span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span>Free audits remaining: 2 / 3</span>
              </div>
            )}
          </div>
          
          <Button variant="link" className="text-primary font-bold">
            Unlock Unlimited Audits
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>

      {/* Auth Modal - Triggered on Save */}
      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)} 
          onSuccess={handleAuthSuccess}
        />
      )}
    </>
  );
};

// Auth Modal Component
const AuthModal = ({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) => {
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      if (mode === "signup") {
        const result = await signUp.email({ email, password, name });
        if (result.error) throw new Error(result.error.message);
      } else {
        const result = await signIn.email({ email, password });
        if (result.error) throw new Error(result.error.message);
      }
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-md bg-card rounded-2xl border border-border shadow-2xl p-8 animate-scale-in">
        <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Save className="w-6 h-6 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">
            {mode === "signup" ? "Save Your Audit" : "Welcome Back"}
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            {mode === "signup" 
              ? "Create a free account to save and track your audits" 
              : "Sign in to access your saved audits"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div>
              <label className="text-sm font-medium mb-1.5 block">Name</label>
              <Input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}
          
          <div>
            <label className="text-sm font-medium mb-1.5 block">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10"
                required
              />
            </div>
          </div>
          
          <div>
            <label className="text-sm font-medium mb-1.5 block">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10"
                required
                minLength={8}
              />
            </div>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                {mode === "signup" ? "Create Account & Save" : "Sign In & Save"}
                <ChevronRight className="w-4 h-4 ml-1" />
              </>
            )}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm">
          {mode === "signup" ? (
            <p className="text-muted-foreground">
              Already have an account?{" "}
              <button className="text-primary font-medium hover:underline" onClick={() => setMode("signin")}>
                Sign in
              </button>
            </p>
          ) : (
            <p className="text-muted-foreground">
              Don't have an account?{" "}
              <button className="text-primary font-medium hover:underline" onClick={() => setMode("signup")}>
                Sign up
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
