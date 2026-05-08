"use client";

import { useEffect } from "react";
import { useCvStore } from "@/lib/store";
import { TemplatePreview } from "@/components/cv-templates/ModernTemplate";
import { Button } from "@/components/ui/button";

export default function PrintPage() {
  const { data, selectedTemplate, hasHydrated } = useCvStore();

  useEffect(() => {
    if (!hasHydrated) return;

    const timer = window.setTimeout(() => {
      window.print();
    }, 400);

    const handleAfterPrint = () => {
      window.close();
    };

    window.addEventListener("afterprint", handleAfterPrint);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("afterprint", handleAfterPrint);
    };
  }, [hasHydrated]);

  if (!hasHydrated) {
    return (
      <div className="mx-auto flex min-h-screen max-w-4xl items-center justify-center px-6">
        <div className="rounded-2xl border bg-white px-6 py-5 text-sm text-slate-500 shadow-sm">
          Preparing print preview...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-200 px-6 py-8 print:bg-white print:p-0">
      <div className="print:hidden mx-auto mb-6 flex max-w-5xl items-center justify-between gap-4 rounded-2xl border bg-white px-5 py-4 shadow-sm">
        <div>
          <p className="text-sm font-semibold text-slate-900">Print-ready preview</p>
          <p className="text-sm text-slate-600">
            Use “Save as PDF” in the print dialog for an exact visual match.
          </p>
        </div>
        <Button onClick={() => window.print()}>Print Again</Button>
      </div>

      <div data-print-root className="mx-auto max-w-[860px] print:max-w-none">
        <TemplatePreview
          templateId={selectedTemplate as "modern" | "classic" | "minimal"}
          data={data}
        />
      </div>
    </div>
  );
}
