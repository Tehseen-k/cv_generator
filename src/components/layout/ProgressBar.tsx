import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  currentStep: number;
}

const steps = [
  { id: 1, name: "Upload", helper: "Import or start fresh" },
  { id: 2, name: "Edit", helper: "Refine your details" },
  { id: 3, name: "Enhance", helper: "Generate stronger content" },
  { id: 4, name: "Template", helper: "Choose your design" },
  { id: 5, name: "Export", helper: "Download your CV" },
];

export function ProgressBar({ currentStep }: ProgressBarProps) {
  return (
    <div className="border-b border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] py-7">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="relative hidden gap-4 md:grid md:grid-cols-5">
          <div className="absolute left-[10%] right-[10%] top-5 h-[2px] bg-slate-200" />
          <div
            className="absolute left-[10%] top-5 h-[2px] bg-[linear-gradient(90deg,#0f766e_0%,#2563eb_55%,#7c3aed_100%)] transition-all duration-500"
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 80}%` }}
          />

          {steps.map((step) => {
            const isCompleted = currentStep > step.id;
            const isCurrent = currentStep === step.id;

            return (
              <div key={step.id} className="relative z-10 flex flex-col items-center text-center">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold shadow-sm transition-all duration-300",
                    isCompleted &&
                      "border-transparent bg-[linear-gradient(135deg,#0f766e_0%,#2563eb_60%,#7c3aed_100%)] text-white shadow-[0_10px_30px_rgba(37,99,235,0.25)]",
                    isCurrent &&
                      "border-sky-200 bg-white text-sky-700 ring-8 ring-sky-100 shadow-[0_12px_34px_rgba(14,165,233,0.18)]",
                    !isCompleted && !isCurrent && "border-slate-200 bg-white text-slate-400"
                  )}
                >
                  {isCompleted ? <Check className="h-5 w-5" /> : step.id}
                </div>
                <div className="mt-3">
                  <p
                    className={cn(
                      "text-sm font-semibold",
                      isCurrent || isCompleted ? "text-slate-900" : "text-slate-400"
                    )}
                  >
                    {step.name}
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-xs",
                      isCurrent ? "text-sky-700" : isCompleted ? "text-slate-500" : "text-slate-400"
                    )}
                  >
                    {step.helper}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="md:hidden">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-700">
                Step {currentStep}
              </p>
              <p className="text-lg font-bold text-slate-900">{steps[currentStep - 1]?.name}</p>
            </div>
            <div className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
              {currentStep}/5
            </div>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-[linear-gradient(90deg,#0f766e_0%,#2563eb_55%,#7c3aed_100%)] transition-all duration-500"
              style={{ width: `${(currentStep / steps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
