"use client";

import { useCvStore } from "@/lib/store";
import { canProceedFromStep, getStepGuardMessage } from "@/lib/cv-helpers";
import { ProgressBar } from "@/components/layout/ProgressBar";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import dynamic from "next/dynamic";

// Dynamically import steps to avoid SSR issues with heavy client-side libraries
const UploadStep = dynamic(() => import("@/components/steps/UploadStep"), { ssr: false });
const EditStep = dynamic(() => import("@/components/steps/EditStep"), { ssr: false });
const EnhanceStep = dynamic(() => import("@/components/steps/EnhanceStep"), { ssr: false });
const TemplateStep = dynamic(() => import("@/components/steps/TemplateStep"), { ssr: false });
const ExportStep = dynamic(() => import("@/components/steps/ExportStep"), { ssr: false });

export default function BuilderPage() {
  const { currentStep, data, setStep, hasHydrated } = useCvStore();
  const canProceed = canProceedFromStep(currentStep, data);

  const handleNext = () => setStep(Math.min(currentStep + 1, 5));
  const handlePrev = () => setStep(Math.max(currentStep - 1, 1));

  if (!hasHydrated) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-slate-50">
        <div className="rounded-2xl border bg-white px-6 py-5 text-sm text-slate-500 shadow-sm">
          Loading your CV workspace...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col bg-slate-50">
      <ProgressBar currentStep={currentStep} />
      
      <div className="flex-1 container mx-auto px-4 max-w-5xl py-8 flex flex-col">
        <div className="flex-1 bg-white rounded-2xl shadow-sm border p-6 md:p-8 mb-6">
          {currentStep === 1 && <UploadStep />}
          {currentStep === 2 && <EditStep />}
          {currentStep === 3 && <EnhanceStep />}
          {currentStep === 4 && <TemplateStep />}
          {currentStep === 5 && <ExportStep />}
        </div>

        <div className="flex justify-between items-center bg-white p-4 rounded-xl border shadow-sm">
          <Button 
            variant="outline" 
            onClick={handlePrev} 
            disabled={currentStep === 1}
            className="w-28"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          <div className="text-center">
            <div className="text-sm text-slate-500 font-medium">
              Step {currentStep} of 5
            </div>
            {!canProceed && currentStep < 5 && (
              <div className="mt-1 max-w-xs text-xs text-amber-600">
                {getStepGuardMessage(currentStep)}
              </div>
            )}
          </div>

          <Button 
            onClick={handleNext} 
            disabled={currentStep === 5 || !canProceed}
            className="w-28"
          >
            Next
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
