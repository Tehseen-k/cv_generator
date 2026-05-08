"use client";

import { useState } from "react";
import { useCvStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Sparkles, Check, X, Loader2, WandSparkles } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Project } from "@/types/cv";

type EnhanceTarget =
  | "summary"
  | "about"
  | "intro"
  | `experience:${string}`
  | `project:${string}`;

interface SuggestionState {
  target: EnhanceTarget;
  text: string;
  label: string;
}

function buildCvContext(data: ReturnType<typeof useCvStore.getState>["data"]) {
  const experience = data.experience
    .map((item) => `${item.position} at ${item.company}: ${item.description}`)
    .filter(Boolean)
    .join("\n");

  const education = data.education
    .map((item) => `${item.degree} ${item.fieldOfStudy} - ${item.institution}`)
    .filter(Boolean)
    .join("\n");

  const projects = data.projects
    .map((item) => `${item.name}: ${item.description}`)
    .filter(Boolean)
    .join("\n");

  const skills = data.skills
    .map((item) => `${item.category}: ${item.items.join(", ")}`)
    .filter(Boolean)
    .join("\n");

  return {
    personalInfo: data.personalInfo,
    intro: data.intro,
    summary: data.summary,
    about: data.about,
    experience,
    education,
    projects,
    skills,
  };
}

async function requestEnhancement(params: {
  field: string;
  action: "enhance" | "generate";
  content: string;
  context: ReturnType<typeof buildCvContext>;
}) {
  const res = await fetch("/api/enhance", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });

  const result = await res.json();
  if (!res.ok) {
    throw new Error(result.error || "Failed to generate suggestion");
  }

  return result.enhancedText as string;
}

function ActionPanel({
  title,
  description,
  currentText,
  suggestion,
  onGenerate,
  onEnhance,
  onAccept,
  onReject,
  onSuggestionChange,
  canEnhance,
  isActive,
  isBusy,
}: {
  title: string;
  description: string;
  currentText: string;
  suggestion: string | null;
  onGenerate: () => void;
  onEnhance: () => void;
  onAccept: () => void;
  onReject: () => void;
  onSuggestionChange: (value: string) => void;
  canEnhance: boolean;
  isActive: boolean;
  isBusy: boolean;
}) {
  return (
    <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
        </div>
        {!suggestion && (
          <div className="flex gap-2">
            <Button
              onClick={onGenerate}
              disabled={isBusy}
              size="sm"
              variant="outline"
              className="border-sky-200 text-sky-700 hover:bg-sky-50"
            >
              {isBusy && isActive ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <WandSparkles className="mr-2 h-4 w-4" />
              )}
              Generate
            </Button>
            <Button
              onClick={onEnhance}
              disabled={isBusy || !canEnhance}
              size="sm"
              className="bg-slate-900 text-white hover:bg-slate-800"
            >
              {isBusy && isActive ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Enhance
            </Button>
          </div>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
            Current
          </span>
          <Textarea
            value={currentText}
            readOnly
            className="min-h-[170px] bg-slate-50 text-sm text-slate-600"
          />
        </div>

        <div className="space-y-2">
          <span className="flex items-center text-xs font-semibold uppercase tracking-[0.25em] text-sky-700">
            <Sparkles className="mr-1 h-3 w-3" />
            Suggestion
          </span>
          <Textarea
            value={suggestion || ""}
            onChange={(e) => onSuggestionChange(e.target.value)}
            placeholder="Generated content will appear here."
            className="min-h-[170px] border-sky-200 bg-sky-50/40 text-sm text-slate-900"
          />
          {suggestion && (
            <div className="flex gap-2 pt-2">
              <Button onClick={onAccept} size="sm" className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                <Check className="mr-2 h-4 w-4" />
                Accept
              </Button>
              <Button onClick={onReject} size="sm" variant="outline" className="flex-1">
                <X className="mr-2 h-4 w-4" />
                Reject
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function EnhanceStep() {
  const { data, updateData } = useCvStore();
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [activeTarget, setActiveTarget] = useState<EnhanceTarget | null>(null);
  const [suggestion, setSuggestion] = useState<SuggestionState | null>(null);

  const context = buildCvContext(data);

  const runAi = async ({
    target,
    field,
    action,
    currentText,
    label,
  }: {
    target: EnhanceTarget;
    field: string;
    action: "enhance" | "generate";
    currentText: string;
    label: string;
  }) => {
    setIsEnhancing(true);
    setActiveTarget(target);

    try {
      const text = await requestEnhancement({
        field,
        action,
        content: currentText,
        context,
      });

      setSuggestion({ target, text, label });
    } catch (error) {
      console.error(error);
    } finally {
      setIsEnhancing(false);
    }
  };

  const acceptSuggestion = () => {
    if (!suggestion) return;

    if (suggestion.target === "summary") {
      updateData({ summary: suggestion.text });
    } else if (suggestion.target === "about") {
      updateData({ about: suggestion.text });
    } else if (suggestion.target === "intro") {
      updateData({ intro: suggestion.text });
    } else if (suggestion.target.startsWith("experience:")) {
      const id = suggestion.target.split(":")[1];
      updateData({
        experience: data.experience.map((item) =>
          item.id === id ? { ...item, description: suggestion.text } : item
        ),
      });
    } else if (suggestion.target.startsWith("project:")) {
      const id = suggestion.target.split(":")[1];
      updateData({
        projects: data.projects.map((item) =>
          item.id === id ? { ...item, description: suggestion.text } : item
        ),
      });
    }

    setSuggestion(null);
    setActiveTarget(null);
  };

  const rejectSuggestion = () => {
    setSuggestion(null);
    setActiveTarget(null);
  };

  const summarySuggestion = suggestion?.target === "summary" ? suggestion.text : null;
  const aboutSuggestion = suggestion?.target === "about" ? suggestion.text : null;
  const introSuggestion = suggestion?.target === "intro" ? suggestion.text : null;

  return (
    <div className="flex h-full flex-col animate-in fade-in duration-500">
      <div className="mb-6 inline-flex w-max items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-sm font-semibold text-sky-700">
        <Sparkles className="h-4 w-4" />
        AI Content Studio
      </div>

      <div className="mb-8">
        <h2 className="mb-2 text-2xl font-bold text-slate-900">Generate or Enhance Your Content</h2>
        <p className="max-w-3xl text-slate-600">
          If content already exists, AI can sharpen it. If it is missing, AI can generate a summary,
          about section, intro, stronger role descriptions, and richer project details from the
          information already available in your CV.
        </p>
      </div>

      <div className="space-y-6">
        <ActionPanel
          title="Professional Summary"
          description="Create or improve the main professional summary shown on the CV."
          currentText={data.summary}
          suggestion={summarySuggestion}
          onGenerate={() =>
            runAi({
              target: "summary",
              field: "summary",
              action: "generate",
              currentText: data.summary,
              label: "Professional Summary",
            })
          }
          onEnhance={() =>
            runAi({
              target: "summary",
              field: "summary",
              action: "enhance",
              currentText: data.summary,
              label: "Professional Summary",
            })
          }
          onAccept={acceptSuggestion}
          onReject={rejectSuggestion}
          onSuggestionChange={(value) =>
            setSuggestion((prev) => (prev ? { ...prev, text: value } : prev))
          }
          canEnhance={Boolean(data.summary.trim())}
          isActive={activeTarget === "summary"}
          isBusy={isEnhancing}
        />

        <div className="grid gap-6 xl:grid-cols-2">
          <ActionPanel
            title="About / Profile"
            description="Generate a warmer profile-style version from the current CV details."
            currentText={data.about}
            suggestion={aboutSuggestion}
            onGenerate={() =>
              runAi({
                target: "about",
                field: "about",
                action: "generate",
                currentText: data.summary,
                
                label: "About / Profile",
              })
            }
            onEnhance={() =>
              runAi({
                target: "about",
                field: "about",
                action: "enhance",
                currentText: data.about,
                label: "About / Profile",
              })
            }
            onAccept={acceptSuggestion}
            onReject={rejectSuggestion}
            onSuggestionChange={(value) =>
              setSuggestion((prev) => (prev ? { ...prev, text: value } : prev))
            }
            canEnhance={Boolean(data.summary.trim())}
            isActive={activeTarget === "about"}
            isBusy={isEnhancing}
          />

          <ActionPanel
            title="Intro"
            description="Generate a short intro that works well for the top of a modern CV."
            currentText={data.intro}
            suggestion={introSuggestion}
            onGenerate={() =>
              runAi({
                target: "intro",
                field: "intro",
                action: "generate",
                currentText: data.intro,
                label: "Intro",
              })
            }
            onEnhance={() =>
              runAi({
                target: "intro",
                field: "intro",
                action: "enhance",
                currentText: data.intro,
                label: "Intro",
              })
            }
            onAccept={acceptSuggestion}
            onReject={rejectSuggestion}
            onSuggestionChange={(value) =>
              setSuggestion((prev) => (prev ? { ...prev, text: value } : prev))
            }
            canEnhance={Boolean(data.summary.trim())}
            isActive={activeTarget === "intro"}
            isBusy={isEnhancing}
          />
        </div>

        {data.experience.length > 0 && (
          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <h3 className="text-lg font-semibold text-slate-900">Experience Descriptions</h3>
              <p className="mt-1 text-sm text-slate-600">
                Improve role descriptions into stronger impact-focused bullets.
              </p>
            </div>
            <div className="space-y-5">
              {data.experience.map((exp) => {
                const target = `experience:${exp.id}` as const;
                const currentSuggestion = suggestion?.target === target ? suggestion.text : null;

                return (
                  <ActionPanel
                    key={exp.id}
                    title={`${exp.position || "Role"}${exp.company ? ` at ${exp.company}` : ""}`}
                    description="Generate missing details or enhance the current role description."
                    currentText={exp.description}
                    suggestion={currentSuggestion}
                    onGenerate={() =>
                      runAi({
                        target,
                        field: "experience",
                        action: "generate",
                        currentText: exp.description,
                        label: "Experience",
                      })
                    }
                    onEnhance={() =>
                      runAi({
                        target,
                        field: "experience",
                        action: "enhance",
                        currentText: exp.description,
                        label: "Experience",
                      })
                    }
                    onAccept={acceptSuggestion}
                    onReject={rejectSuggestion}
                    onSuggestionChange={(value) =>
                      setSuggestion((prev) => (prev ? { ...prev, text: value } : prev))
                    }
                    canEnhance={Boolean(exp.description.trim())}
                    isActive={activeTarget === target}
                    isBusy={isEnhancing}
                  />
                );
              })}
            </div>
          </div>
        )}

        {data.projects.length > 0 && (
          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <h3 className="text-lg font-semibold text-slate-900">Project Details</h3>
              <p className="mt-1 text-sm text-slate-600">
                Expand project information using project names, technologies, and the rest of the CV.
              </p>
            </div>
            <div className="space-y-5">
              {data.projects.map((project: Project) => {
                const target = `project:${project.id}` as const;
                const currentSuggestion = suggestion?.target === target ? suggestion.text : null;

                return (
                  <ActionPanel
                    key={project.id}
                    title={project.name || "Project"}
                    description="Generate richer project detail or refine the current description."
                    currentText={project.description}
                    suggestion={currentSuggestion}
                    onGenerate={() =>
                      runAi({
                        target,
                        field: "project",
                        action: "generate",
                        currentText: project.description,
                        label: "Project",
                      })
                    }
                    onEnhance={() =>
                      runAi({
                        target,
                        field: "project",
                        action: "enhance",
                        currentText: project.description,
                        label: "Project",
                      })
                    }
                    onAccept={acceptSuggestion}
                    onReject={rejectSuggestion}
                    onSuggestionChange={(value) =>
                      setSuggestion((prev) => (prev ? { ...prev, text: value } : prev))
                    }
                    canEnhance={Boolean(project.description.trim())}
                    isActive={activeTarget === target}
                    isBusy={isEnhancing}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
