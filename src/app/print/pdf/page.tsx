import { TemplatePreview, TemplateId } from "@/components/cv-templates/ModernTemplate";
import { CvData, emptyCvData } from "@/types/cv";

function safeDecodeBase64Url(value: string) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), "=");
  return Buffer.from(padded, "base64").toString("utf8");
}

function safeTemplateId(value: string | undefined): TemplateId {
  if (value === "classic" || value === "minimal" || value === "modern") return value;
  return "modern";
}

function parseCvData(value: string | undefined): CvData {
  if (!value) return emptyCvData;
  try {
    const json = safeDecodeBase64Url(value);
    const parsed = JSON.parse(json) as Partial<CvData>;
    return {
      ...emptyCvData,
      ...parsed,
      personalInfo: {
        ...emptyCvData.personalInfo,
        ...(parsed.personalInfo ?? {}),
      },
      experience: parsed.experience ?? [],
      education: parsed.education ?? [],
      projects: parsed.projects ?? [],
      skills: parsed.skills ?? [],
      certifications: parsed.certifications ?? [],
    };
  } catch {
    return emptyCvData;
  }
}

export default async function PdfPrintPage({
  searchParams,
}: {
  searchParams?: { d?: string; t?: string } | Promise<{ d?: string; t?: string }>;
}) {
  const resolved = await Promise.resolve(searchParams ?? {});
  const { d, t } = resolved;
  const templateId = safeTemplateId(t);
  const data = parseCvData(d);

  return (
    <div className="bg-white">
      <div data-print-root className="mx-auto w-[794px] min-h-[1123px] bg-white">
        <TemplatePreview templateId={templateId} data={data} />
      </div>
    </div>
  );
}

