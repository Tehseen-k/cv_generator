import { NextRequest, NextResponse } from "next/server";
import { CvData } from "@/types/cv";
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  ExternalHyperlink,
} from "docx";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function nonEmpty(value: string | undefined | null) {
  return typeof value === "string" && value.trim().length > 0;
}

function joinContact(data: CvData) {
  return [
    data.personalInfo.email,
    data.personalInfo.phone,
    data.personalInfo.location,
    data.personalInfo.website,
    data.personalInfo.linkedin,
    data.personalInfo.github,
  ].filter(nonEmpty) as string[];
}

function sectionTitle(title: string) {
  return new Paragraph({
    text: title,
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 120 },
  });
}

function bodyParagraph(text: string) {
  return new Paragraph({
    children: [new TextRun({ text })],
    spacing: { after: 80 },
  });
}

function bulletParagraph(text: string) {
  return new Paragraph({
    text,
    bullet: { level: 0 },
    spacing: { after: 60 },
  });
}

function linkOrText(value: string) {
  if (/^https?:\/\//i.test(value)) {
    return new ExternalHyperlink({
      link: value,
      children: [new TextRun({ text: value, style: "Hyperlink" })],
    });
  }
  return new TextRun({ text: value });
}

export async function POST(req: NextRequest) {
  try {
    const { data } = (await req.json()) as { data: CvData };
    const safe: CvData = data;

    const contact = joinContact(safe);

    const children: Paragraph[] = [];

    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: safe.personalInfo.fullName || "Your Name",
            bold: true,
            size: 36,
          }),
        ],
        alignment: AlignmentType.LEFT,
        spacing: { after: 120 },
      })
    );

    if (contact.length) {
      children.push(
        new Paragraph({
          children: contact.map((item, idx) => [
            ...(idx ? [new TextRun({ text: "  •  ", color: "666666" })] : []),
            linkOrText(item),
          ]).flat(),
          spacing: { after: 160 },
        })
      );
    }

    if (nonEmpty(safe.intro)) children.push(bodyParagraph(safe.intro));

    if (nonEmpty(safe.summary)) {
      children.push(sectionTitle("Summary"));
      children.push(bodyParagraph(safe.summary));
    }

    if (nonEmpty(safe.about)) {
      children.push(sectionTitle("Profile"));
      children.push(bodyParagraph(safe.about));
    }

    if (safe.experience?.length) {
      children.push(sectionTitle("Experience"));
      for (const exp of safe.experience) {
        children.push(
          new Paragraph({
            children: [
              new TextRun({ text: exp.position || "Role Title", bold: true }),
              new TextRun({ text: exp.company ? ` — ${exp.company}` : "" }),
              new TextRun({
                text: `  (${exp.startDate || "Start"} - ${exp.current ? "Present" : exp.endDate || "End"})`,
                color: "666666",
              }),
            ],
            spacing: { after: 60 },
          })
        );
        const lines = (exp.description || "")
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean);
        for (const line of lines) {
          const cleaned = line.startsWith("-") ? line.replace(/^-+\s*/, "") : line;
          children.push(bulletParagraph(cleaned));
        }
      }
    }

    if (safe.projects?.length) {
      children.push(sectionTitle("Projects"));
      for (const project of safe.projects) {
        children.push(
          new Paragraph({
            children: [new TextRun({ text: project.name || "Project", bold: true })],
            spacing: { after: 40 },
          })
        );
        if (nonEmpty(project.description)) children.push(bodyParagraph(project.description));
        if (nonEmpty(project.url)) children.push(bodyParagraph(project.url!));
        if (project.technologies?.length) {
          children.push(
            bodyParagraph(`Tech: ${project.technologies.filter(Boolean).join(", ")}`)
          );
        }
      }
    }

    if (safe.education?.length) {
      children.push(sectionTitle("Education"));
      for (const edu of safe.education) {
        children.push(
          new Paragraph({
            children: [
              new TextRun({
                text:
                  [edu.degree, edu.fieldOfStudy].filter(Boolean).join(" in ") ||
                  "Degree",
                bold: true,
              }),
              new TextRun({
                text: edu.institution ? ` — ${edu.institution}` : "",
              }),
              new TextRun({
                text: `  (${edu.startDate || "Start"} - ${edu.current ? "Present" : edu.endDate || "End"})`,
                color: "666666",
              }),
            ],
            spacing: { after: 60 },
          })
        );
        const extras = [edu.location, edu.score, edu.highlights].filter(nonEmpty) as string[];
        for (const extra of extras) children.push(bodyParagraph(extra));
      }
    }

    if (safe.skills?.length) {
      children.push(sectionTitle("Skills"));
      for (const group of safe.skills) {
        const items = (group.items || []).filter(Boolean).join(", ");
        if (!items) continue;
        children.push(
          new Paragraph({
            children: [
              new TextRun({ text: (group.category || "General") + ": ", bold: true }),
              new TextRun({ text: items }),
            ],
            spacing: { after: 80 },
          })
        );
      }
    }

    if (safe.certifications?.length) {
      children.push(sectionTitle("Certifications"));
      for (const cert of safe.certifications) {
        const parts = [cert.name, cert.issuer, cert.date].filter(nonEmpty) as string[];
        if (parts.length) children.push(bodyParagraph(parts.join(" — ")));
        if (nonEmpty(cert.url)) children.push(bodyParagraph(cert.url!));
      }
    }

    const doc = new Document({
      sections: [
        {
          properties: {},
          children,
        },
      ],
    });

    const buffer = await Packer.toBuffer(doc);
    const bytes = new Uint8Array(buffer);

    return new NextResponse(bytes, {
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "Content-Disposition": 'attachment; filename="cv.docx"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error: unknown) {
    console.error("DOCX export error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to export DOCX" },
      { status: 500 }
    );
  }
}

