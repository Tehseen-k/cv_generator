"use client";

import { useState } from "react";
import { useCvStore } from "@/lib/store";
import { generatePdf } from "@/lib/pdf-export";
import { Button } from "@/components/ui/button";
import { Download, FileText, CheckCircle2, Loader2, RotateCcw } from "lucide-react";
import { ModernTemplate } from "@/components/cv-templates/ModernTemplate";

export default function ExportStep() {
  const { data, reset } = useCvStore();
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const handleDownloadPdf = async () => {
    setIsExportingPdf(true);
    setError(null);
    try {
      const blob = await generatePdf(data);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      const name = data.personalInfo.fullName.replace(/\s+/g, "_") || "Resume";
      link.download = `${name}_CV.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setDownloadSuccess("PDF");
      setTimeout(() => setDownloadSuccess(null), 4000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to generate PDF.");
    } finally {
      setIsExportingPdf(false);
    }
  };

  const busy = isExportingPdf;

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      {/* Title */}
      <div className="mb-8 flex items-center gap-4">
        <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Your Resume is Ready!</h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Download your professional CV below.
          </p>
        </div>
      </div>

      {/* Export Buttons */}
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <button
          onClick={handleDownloadPdf}
          disabled={busy}
          className="flex items-center justify-center gap-3 p-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white transition-colors shadow-lg shadow-indigo-200 group"
        >
          {isExportingPdf ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <FileText className="w-5 h-5 group-hover:scale-110 transition-transform" />
          )}
          <span className="font-semibold text-base">Download PDF</span>
        </button>

        <button
          disabled
          className="flex items-center justify-center gap-3 p-5 rounded-2xl border-2 border-slate-200 text-slate-400 cursor-not-allowed bg-slate-50 relative"
        >
          <Download className="w-5 h-5" />
          <span className="font-semibold text-base">Download DOCX</span>
          <span className="absolute top-2 right-3 text-[10px] bg-slate-200 text-slate-500 rounded px-1.5 py-0.5 font-medium">
            Coming soon
          </span>
        </button>
      </div>

      {/* Feedback */}
      {downloadSuccess && (
        <div className="mb-4 p-3 bg-green-50 text-green-700 border border-green-200 rounded-xl text-sm font-medium flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4" />
          Successfully downloaded your {downloadSuccess}!
        </div>
      )}
      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 border border-red-200 rounded-xl text-sm">
          {error}
        </div>
      )}

      {/* Preview Toggle */}
      <div className="mt-2 mb-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowPreview((v) => !v)}
        >
          {showPreview ? "Hide Preview" : "Show CV Preview"}
        </Button>
      </div>

      {showPreview && (
        <div className="bg-slate-100 rounded-xl border p-4 overflow-y-auto max-h-[500px] animate-in fade-in duration-300">
          <div
            style={{ transform: "scale(0.72)", width: "139%", transformOrigin: "top left" }}
          >
            <ModernTemplate data={data} />
          </div>
        </div>
      )}

      {/* Start Over */}
      <div className="mt-auto pt-8 border-t flex justify-end">
        <Button
          variant="ghost"
          size="sm"
          className="text-slate-400 hover:text-red-500"
          onClick={() => {
            if (confirm("Start over? This will clear all your CV data.")) reset();
          }}
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Start Over
        </Button>
      </div>
    </div>
  );
}
