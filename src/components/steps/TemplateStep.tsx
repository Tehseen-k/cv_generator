"use client";

import { useCvStore } from "@/lib/store";
import { ModernTemplate } from "@/components/cv-templates/ModernTemplate";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const TEMPLATES = [
  {
    id: "modern",
    name: "Modern",
    description: "Bold indigo header with clean section dividers. Great for tech roles.",
    accent: "bg-indigo-600",
  },
  {
    id: "classic",
    name: "Classic",
    description: "Traditional layout, understated colors. Perfect for finance or law.",
    accent: "bg-slate-700",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Lots of whitespace. Let your content breathe.",
    accent: "bg-teal-600",
  },
];

export default function TemplateStep() {
  const { data, selectedTemplate, setTemplate } = useCvStore();

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Choose a Template</h2>
        <p className="text-slate-600">
          Pick a design. Switch anytime — your data is never lost.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1 min-h-0">
        {/* Template picker */}
        <div className="space-y-3 lg:col-span-1">
          {TEMPLATES.map((tmpl) => {
            const active = selectedTemplate === tmpl.id;
            return (
              <button
                key={tmpl.id}
                onClick={() => setTemplate(tmpl.id)}
                className={cn(
                  "w-full text-left p-4 rounded-xl border transition-all",
                  active
                    ? "border-indigo-600 bg-indigo-50 shadow-md ring-1 ring-indigo-600"
                    : "border-slate-200 bg-white hover:border-indigo-300 hover:shadow-sm"
                )}
              >
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center gap-2">
                    <span className={cn("w-3 h-3 rounded-full", tmpl.accent)} />
                    <span className="font-semibold text-slate-900 text-sm">{tmpl.name}</span>
                  </div>
                  {active && <Check className="w-4 h-4 text-indigo-600" />}
                </div>
                <p className="text-xs text-slate-500 pl-5">{tmpl.description}</p>
              </button>
            );
          })}

          <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-700">
            <strong>Tip:</strong> Classic and Minimal templates use the same data — only the styling differs.
          </div>
        </div>

        {/* Live preview */}
        <div className="lg:col-span-2 bg-slate-100 rounded-xl p-4 border overflow-y-auto max-h-[600px]">
          <div
            className="origin-top-left"
            style={{ transform: "scale(0.72)", width: "139%", transformOrigin: "top left" }}
          >
            <ModernTemplate data={data} />
          </div>
        </div>
      </div>
    </div>
  );
}
