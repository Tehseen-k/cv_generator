import ExcelJS from "exceljs";

function styleHeader(row: ExcelJS.Row, color: string) {
  row.height = 22;
  row.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: color },
    };
    cell.alignment = { vertical: "middle", horizontal: "center" };
    cell.border = {
      top: { style: "thin", color: { argb: "FFD9E2EC" } },
      left: { style: "thin", color: { argb: "FFD9E2EC" } },
      bottom: { style: "thin", color: { argb: "FFD9E2EC" } },
      right: { style: "thin", color: { argb: "FFD9E2EC" } },
    };
  });
}

function styleSheet(sheet: ExcelJS.Worksheet, title: string, subtitle: string) {
  sheet.views = [{ state: "frozen", ySplit: 2 }];
  sheet.mergeCells("A1:F1");
  sheet.getCell("A1").value = title;
  sheet.getCell("A1").font = { size: 16, bold: true, color: { argb: "FF12304A" } };
  sheet.getCell("A2").value = subtitle;
  sheet.getCell("A2").font = { italic: true, color: { argb: "FF5F6F82" } };
}

export async function GET() {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "CV Generator";
  workbook.created = new Date();

  const guide = workbook.addWorksheet("Read Me");
  styleSheet(
    guide,
    "How To Fill This CV Template",
    "Keep one row per item and replace the sample data with your own details."
  );
  guide.columns = [
    { header: "Section", key: "Section", width: 22 },
    { header: "What To Add", key: "WhatToAdd", width: 46 },
    { header: "Tips", key: "Tips", width: 58 },
  ];
  guide.spliceRows(3, 0, guide.columns.map((col) => col.header as string));
  styleHeader(guide.getRow(3), "FF334155");
  guide.addRow({
    Section: "Basic Info",
    WhatToAdd: "Name, contact details, intro, summary, and about/profile.",
    Tips: "Use the intro for a short headline, the summary for your main value proposition, and about for a slightly fuller profile.",
  });
  guide.addRow({
    Section: "Experience",
    WhatToAdd: "One row per role with company, job title, dates, and impact-focused description.",
    Tips: "Prefer measurable outcomes, ownership, tools used, and business impact.",
  });
  guide.addRow({
    Section: "Education",
    WhatToAdd: "Degree, institution, dates, GPA/score, location, and academic highlights.",
    Tips: "Include honors, thesis, coursework, scholarships, or leadership if relevant.",
  });
  guide.addRow({
    Section: "Projects / Skills",
    WhatToAdd: "Portfolio projects, technologies, grouped skills, and certifications.",
    Tips: "Keep project descriptions concise and outcome-oriented. Group skills by category.",
  });

  const basic = workbook.addWorksheet("Basic Info");
  styleSheet(basic, "CV Template", "Complete the sample rows or replace them with your own information.");
  basic.columns = [
    { header: "FullName", key: "FullName", width: 24 },
    { header: "Email", key: "Email", width: 28 },
    { header: "Phone", key: "Phone", width: 18 },
    { header: "Location", key: "Location", width: 22 },
    { header: "Website", key: "Website", width: 24 },
    { header: "LinkedIn", key: "LinkedIn", width: 28 },
    { header: "GitHub", key: "GitHub", width: 22 },
    { header: "TargetRole", key: "TargetRole", width: 24 },
    { header: "Intro", key: "Intro", width: 38 },
    { header: "Summary", key: "Summary", width: 60 },
    { header: "About", key: "About", width: 60 },
  ];
  basic.spliceRows(3, 0, basic.columns.map((col) => col.header as string));
  styleHeader(basic.getRow(3), "FF1D4ED8");
  basic.addRow({
    FullName: "Jane Doe",
    Email: "jane.doe@example.com",
    Phone: "+1 555-0123",
    Location: "San Francisco, CA",
    Website: "janedoe.dev",
    LinkedIn: "linkedin.com/in/janedoe",
    GitHub: "github.com/janedoe",
    TargetRole: "Senior Frontend Engineer",
    Intro: "Frontend engineer focused on building fast, polished, user-centered products.",
    Summary:
      "Product-minded engineer with experience shipping performant web apps, improving UX, and collaborating across engineering, product, and design.",
    About:
      "I enjoy translating product ideas into reliable digital experiences, balancing clean engineering with thoughtful UX and cross-functional collaboration.",
  });

  const experience = workbook.addWorksheet("Experience");
  styleSheet(experience, "Experience", "Add one row per role. Use short, impact-focused descriptions.");
  experience.columns = [
    { header: "Company", key: "Company", width: 24 },
    { header: "Position", key: "Position", width: 24 },
    { header: "Location", key: "Location", width: 20 },
    { header: "StartDate", key: "StartDate", width: 14 },
    { header: "EndDate", key: "EndDate", width: 14 },
    { header: "Current", key: "Current", width: 12 },
    { header: "Description", key: "Description", width: 70 },
  ];
  experience.spliceRows(3, 0, experience.columns.map((col) => col.header as string));
  styleHeader(experience.getRow(3), "FF0F766E");
  experience.addRow({
    Company: "Acme Corp",
    Position: "Senior Frontend Engineer",
    Location: "Remote",
    StartDate: "Jan 2022",
    EndDate: "Present",
    Current: "Yes",
    Description:
      "Led redesign of the customer dashboard, improved task completion by 28%, and reduced page load time by 40%.",
  });

  const education = workbook.addWorksheet("Education");
  styleSheet(education, "Education", "Include degree details, dates, and optional achievements.");
  education.columns = [
    { header: "Institution", key: "Institution", width: 26 },
    { header: "Degree", key: "Degree", width: 24 },
    { header: "FieldOfStudy", key: "FieldOfStudy", width: 22 },
    { header: "Location", key: "Location", width: 18 },
    { header: "StartDate", key: "StartDate", width: 14 },
    { header: "EndDate", key: "EndDate", width: 14 },
    { header: "Current", key: "Current", width: 12 },
    { header: "Score", key: "Score", width: 14 },
    { header: "Highlights", key: "Highlights", width: 42 },
  ];
  education.spliceRows(3, 0, education.columns.map((col) => col.header as string));
  styleHeader(education.getRow(3), "FF7C3AED");
  education.addRow({
    Institution: "State University",
    Degree: "Bachelor of Science",
    FieldOfStudy: "Computer Science",
    Location: "California, USA",
    StartDate: "Sep 2015",
    EndDate: "May 2019",
    Current: "No",
    Score: "3.8 GPA",
    Highlights: "Dean's List, Final Year Project in Distributed Systems",
  });

  const projects = workbook.addWorksheet("Projects");
  styleSheet(projects, "Projects", "Use this for notable portfolio, freelance, or academic work.");
  projects.columns = [
    { header: "Name", key: "Name", width: 24 },
    { header: "Role", key: "Role", width: 22 },
    { header: "Description", key: "Description", width: 60 },
    { header: "Url", key: "Url", width: 28 },
    { header: "Technologies", key: "Technologies", width: 36 },
  ];
  projects.spliceRows(3, 0, projects.columns.map((col) => col.header as string));
  styleHeader(projects.getRow(3), "FFEA580C");
  projects.addRow({
    Name: "E-Commerce Platform",
    Role: "Full Stack Developer",
    Description:
      "Built a storefront with payments, authentication, order management, and reporting.",
    Url: "github.com/janedoe/ecommerce",
    Technologies: "Next.js, Stripe, Prisma, PostgreSQL",
  });

  const skills = workbook.addWorksheet("Skills");
  styleSheet(skills, "Skills", "Use one row per skill category.");
  skills.columns = [
    { header: "Category", key: "Category", width: 24 },
    { header: "Skill", key: "Skill", width: 60 },
  ];
  skills.spliceRows(3, 0, skills.columns.map((col) => col.header as string));
  styleHeader(skills.getRow(3), "FF0891B2");
  skills.addRow({ Category: "Programming", Skill: "JavaScript, TypeScript, Python" });
  skills.addRow({ Category: "Tools", Skill: "React, Next.js, Tailwind CSS, Figma" });

  const certifications = workbook.addWorksheet("Certifications");
  styleSheet(certifications, "Certifications", "Optional, but useful for platform, cloud, or industry credentials.");
  certifications.columns = [
    { header: "Name", key: "Name", width: 30 },
    { header: "Issuer", key: "Issuer", width: 24 },
    { header: "Date", key: "Date", width: 14 },
    { header: "Url", key: "Url", width: 36 },
  ];
  certifications.spliceRows(3, 0, certifications.columns.map((col) => col.header as string));
  styleHeader(certifications.getRow(3), "FFBE123C");
  certifications.addRow({
    Name: "AWS Cloud Practitioner",
    Issuer: "Amazon Web Services",
    Date: "2024",
    Url: "https://aws.amazon.com/certification/",
  });

  for (const sheet of workbook.worksheets) {
    sheet.eachRow((row, rowNumber) => {
      if (rowNumber >= 4) {
        row.height = 34;
        row.eachCell((cell) => {
          cell.alignment = { vertical: "top", wrapText: true };
          cell.border = {
            top: { style: "thin", color: { argb: "FFE2E8F0" } },
            left: { style: "thin", color: { argb: "FFE2E8F0" } },
            bottom: { style: "thin", color: { argb: "FFE2E8F0" } },
            right: { style: "thin", color: { argb: "FFE2E8F0" } },
          };
        });
      }
    });
  }

  const buffer = await workbook.xlsx.writeBuffer();

  return new Response(buffer, {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": 'attachment; filename="cv-template.xlsx"',
    },
  });
}
