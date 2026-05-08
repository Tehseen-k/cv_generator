"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, AlertCircle, FileSpreadsheet, FileText } from "lucide-react";
import { useCvStore } from "@/lib/store";
import { parseExcel, parseText } from "@/lib/parser";
import { Button } from "@/components/ui/button";

export default function UploadStep() {
  const { updateData, setStep } = useCvStore();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      setError(null);
      if (acceptedFiles.length === 0) return;
      const file = acceptedFiles[0];
      setIsLoading(true);
      try {
        let parsedData;
        if (file.name.endsWith(".xlsx") || file.name.endsWith(".xls")) {
          const arrayBuffer = await file.arrayBuffer();
          parsedData = await parseExcel(arrayBuffer);
        } else if (file.name.endsWith(".txt")) {
          const text = await file.text();
          parsedData = await parseText(text);
        } else {
          throw new Error("Unsupported file format. Please upload .xlsx or .txt");
        }
        updateData(parsedData);
        setStep(2);
      } catch (err: unknown) {
        setError(
          err instanceof Error ? err.message : "Failed to parse file. Please check the format."
        );
      } finally {
        setIsLoading(false);
      }
    },
    [updateData, setStep]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
      "application/vnd.ms-excel": [".xls"],
      "text/plain": [".txt"],
    },
    maxFiles: 1,
  });

  // Use anchor + download attribute so it works as a true file download
  const handleDownload = (path: string, filename: string) => {
    const a = document.createElement("a");
    a.href = path;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Upload Your Data</h2>
        <p className="text-slate-600">
          Upload your existing resume data or download our template. We&apos;ll automatically
          extract and structure your information.
        </p>
      </div>

      {/* Drop Zone */}
      <div
        {...getRootProps()}
        className={[
          "flex-1 min-h-[280px] border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-8 transition-all cursor-pointer",
          isDragActive
            ? "border-indigo-500 bg-indigo-50 scale-[1.01]"
            : "border-slate-300 hover:border-indigo-400 hover:bg-slate-50",
          error ? "border-red-300 bg-red-50" : "",
        ].join(" ")}
      >
        <input {...getInputProps()} />

        {isLoading ? (
          <div className="flex flex-col items-center text-indigo-600">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4" />
            <p className="font-medium">Extracting data…</p>
            <p className="text-sm text-slate-400 mt-1">This takes just a moment</p>
          </div>
        ) : (
          <>
            <div className="w-16 h-16 bg-white shadow-sm rounded-full flex items-center justify-center mb-4 text-indigo-600">
              <UploadCloud className="w-8 h-8" />
            </div>
            <p className="text-lg font-semibold text-slate-900 mb-1">
              {isDragActive ? "Drop your file here" : "Click or drag file to upload"}
            </p>
            <p className="text-sm text-slate-500 mb-6 text-center max-w-sm">
              Supports <span className="font-medium">.xlsx</span> and{" "}
              <span className="font-medium">.txt</span> formats. Processed entirely in your
              browser.
            </p>
            <Button variant="secondary" className="pointer-events-none">
              Browse Files
            </Button>
          </>
        )}
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg flex items-start gap-3 border border-red-200">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* Template Downloads */}
      <div className="mt-10">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
          Don&apos;t have a file yet? Download a template
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <button
            onClick={() => handleDownload("/templates/cv-template.xlsx", "cv-template.xlsx")}
            className="flex items-center p-4 border rounded-xl hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-left bg-white group"
          >
            <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mr-4 group-hover:bg-green-200 transition-colors">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-slate-900">Excel Template</p>
              <p className="text-xs text-slate-500">Download cv-template.xlsx</p>
            </div>
          </button>

          <button
            onClick={() => handleDownload("/templates/cv-template.txt", "cv-template.txt")}
            className="flex items-center p-4 border rounded-xl hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-left bg-white group"
          >
            <div className="w-10 h-10 bg-slate-100 text-slate-600 rounded-lg flex items-center justify-center mr-4 group-hover:bg-slate-200 transition-colors">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-slate-900">Text Template</p>
              <p className="text-xs text-slate-500">Download cv-template.txt</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
