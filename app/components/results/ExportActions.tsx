"use client";
import { Download, FileText, Save, Lock } from "lucide-react";
import { Button } from "../ui/button";
import { useSession } from "@/lib/auth-client";

interface ExportActionsProps {
  onDownloadPDF?: () => void;
  onDownloadMarkdown?: () => void;
  onSave?: () => void;
}

export const ExportActions = ({ onDownloadPDF, onDownloadMarkdown, onSave }: ExportActionsProps) => {
  const { data: session } = useSession();
  const isLoggedIn = !!session?.user;

  return (
    <section className="mb-12 md:mb-16 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
      <div className="max-w-2xl mx-auto">
        <div className="card-gradient rounded-2xl border border-border/50 p-6 md:p-8">
          <h3 className="font-bold font-heading text-lg mb-2 text-center">
            Save Your Report
          </h3>
          <p className="text-sm text-muted-foreground text-center mb-6">
            Download or save your audit to track improvements over time
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            {/* Download PDF - Free for all */}
            <Button
              variant="outline"
              className="w-full sm:w-auto gap-2"
              onClick={onDownloadPDF}
            >
              <Download className="w-4 h-4" />
              Download PDF
            </Button>

            {/* Export Markdown - Free for all */}
            <Button
              variant="outline"
              className="w-full sm:w-auto gap-2"
              onClick={onDownloadMarkdown}
            >
              <FileText className="w-4 h-4" />
              Export Markdown
            </Button>

            {/* Save & Track - Requires login */}
            <Button
              variant={isLoggedIn ? "default" : "outline"}
              className="w-full sm:w-auto gap-2"
              onClick={onSave}
            >
              {!isLoggedIn && <Lock className="w-4 h-4" />}
              <Save className="w-4 h-4" />
              Save & Track
            </Button>
          </div>

          {!isLoggedIn && (
            <p className="text-xs text-muted-foreground text-center mt-4">
              🔒 Create a free account to save and track improvements
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
