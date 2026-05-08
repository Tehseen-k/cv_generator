import * as XLSX from "xlsx";
import { generateId } from "./utils";
import { CvData, emptyCvData } from "@/types/cv";
import { hasMeaningfulCvContent } from "./cv-helpers";

type SheetRow = Record<string, string | boolean | number | undefined>;

const fieldAliases: Record<string, string[]> = {
  fullName: ["fullname", "full name", "name", "candidate name"],
  email: ["email", "email address", "mail"],
  phone: ["phone", "phone number", "mobile", "contact", "contact number"],
  location: ["location", "city", "address", "place"],
  website: ["website", "portfolio", "portfolio url", "site"],
  linkedin: ["linkedin", "linkedin url", "linked in"],
  github: ["github", "github url", "git hub"],
  summary: ["summary", "professional summary", "profile summary", "overview"],
  about: ["about", "about me", "profile", "bio"],
  intro: ["intro", "introduction", "headline", "tagline"],
  company: ["company", "employer", "organization"],
  position: ["position", "role", "title", "job title"],
  startDate: ["startdate", "start date", "from", "date from"],
  endDate: ["enddate", "end date", "to", "date to"],
  current: ["current", "present", "is current"],
  description: ["description", "details", "responsibilities", "achievements", "summary"],
  institution: ["institution", "school", "college", "university"],
  degree: ["degree", "qualification"],
  fieldOfStudy: ["fieldofstudy", "field of study", "major", "specialization"],
  score: ["score", "gpa", "grade", "cgpa"],
  highlights: ["highlights", "honors", "achievements", "notes"],
  name: ["name", "project name", "certificate name"],
  url: ["url", "link", "website", "project url"],
  technologies: ["technologies", "tech", "stack", "tools"],
  category: ["category", "group", "skill category"],
  skill: ["skill", "skills", "item"],
  issuer: ["issuer", "organization", "provider"],
  date: ["date", "issued", "issue date", "year"],
};

function asString(value: string | boolean | number | undefined) {
  if (value === undefined || value === null) return "";
  return String(value).trim();
}

function normalizeKey(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function getValue(row: SheetRow, field: string) {
  const aliases = fieldAliases[field] ?? [field];
  const normalizedEntries = Object.entries(row).map(([key, value]) => [normalizeKey(key), value] as const);

  for (const alias of aliases) {
    const normalizedAlias = normalizeKey(alias);
    const directMatch = normalizedEntries.find(([key]) => key === normalizedAlias);
    if (directMatch) return asString(directMatch[1]);
  }

  for (const alias of aliases) {
    const normalizedAlias = normalizeKey(alias);
    const partialMatch = normalizedEntries.find(([key]) => key.includes(normalizedAlias) || normalizedAlias.includes(key));
    if (partialMatch) return asString(partialMatch[1]);
  }

  return "";
}

function truthyValue(value: string) {
  return ["yes", "true", "1", "present", "current"].includes(value.toLowerCase());
}

function getSheetData(workbook: XLSX.WorkBook, preferredNames: string[]) {
  const available = workbook.SheetNames.find((sheetName) =>
    preferredNames.some((name) => normalizeKey(sheetName) === normalizeKey(name))
  );

  if (!available) return [];
  const sheet = workbook.Sheets[available];
  if (!sheet) return [];
  return XLSX.utils.sheet_to_json<SheetRow>(sheet, { defval: "" });
}

function validateParsedData(parsedData: Partial<CvData>) {
  const merged = {
    ...emptyCvData,
    ...parsedData,
    personalInfo: {
      ...emptyCvData.personalInfo,
      ...(parsedData.personalInfo ?? {}),
    },
  };

  if (!hasMeaningfulCvContent(merged)) {
    throw new Error(
      "We found the file, but couldn’t map enough data from it. Please use the template headers/sections, or upload a file with clearer labels like Name, Email, Experience, Education, Skills, Summary, About, or Intro."
    );
  }

  return merged;
}

export async function parseExcel(arrayBuffer: ArrayBuffer): Promise<Partial<CvData>> {
  const workbook = XLSX.read(arrayBuffer, { type: "array" });
  const parsedData: Partial<CvData> = { ...emptyCvData };

  const basicInfo = getSheetData(workbook, ["Basic Info", "Personal Info", "Profile", "Overview"])[0];
  if (basicInfo) {
    parsedData.personalInfo = {
      fullName: getValue(basicInfo, "fullName"),
      email: getValue(basicInfo, "email"),
      phone: getValue(basicInfo, "phone"),
      location: getValue(basicInfo, "location"),
      website: getValue(basicInfo, "website"),
      linkedin: getValue(basicInfo, "linkedin"),
      github: getValue(basicInfo, "github"),
    };
    parsedData.summary = getValue(basicInfo, "summary");
    parsedData.about = getValue(basicInfo, "about");
    parsedData.intro = getValue(basicInfo, "intro");
  }

  parsedData.experience = getSheetData(workbook, ["Experience", "Work Experience", "Employment"]).map((row) => ({
    id: generateId(),
    company: getValue(row, "company"),
    position: getValue(row, "position"),
    startDate: getValue(row, "startDate"),
    endDate: getValue(row, "endDate"),
    current: truthyValue(getValue(row, "current")),
    description: [getValue(row, "location") ? `Location: ${getValue(row, "location")}` : "", getValue(row, "description")]
      .filter(Boolean)
      .join("\n"),
  })).filter((row) => row.company || row.position || row.description);

  parsedData.education = getSheetData(workbook, ["Education", "Academic", "Qualifications"]).map((row) => ({
    id: generateId(),
    institution: getValue(row, "institution"),
    degree: getValue(row, "degree"),
    fieldOfStudy: getValue(row, "fieldOfStudy"),
    startDate: getValue(row, "startDate"),
    endDate: getValue(row, "endDate"),
    current: truthyValue(getValue(row, "current")),
    score: getValue(row, "score"),
    location: getValue(row, "location"),
    highlights: getValue(row, "highlights"),
  })).filter((row) => row.institution || row.degree || row.fieldOfStudy);

  parsedData.projects = getSheetData(workbook, ["Projects", "Project", "Portfolio"]).map((row) => ({
    id: generateId(),
    name: getValue(row, "name"),
    description: getValue(row, "description"),
    url: getValue(row, "url"),
    technologies: getValue(row, "technologies").split(",").map((item) => item.trim()).filter(Boolean),
  })).filter((row) => row.name || row.description);

  const skillsData = getSheetData(workbook, ["Skills", "Skill", "Competencies"]);
  const skillCategories = new Map<string, string[]>();
  skillsData.forEach((row) => {
    const category = getValue(row, "category") || "General";
    const rawSkill = getValue(row, "skill");
    const splitItems = rawSkill.split(",").map((item) => item.trim()).filter(Boolean);
    if (splitItems.length > 0) {
      if (!skillCategories.has(category)) skillCategories.set(category, []);
      skillCategories.get(category)!.push(...splitItems);
    }
  });
  parsedData.skills = Array.from(skillCategories.entries()).map(([category, items]) => ({
    id: generateId(),
    category,
    items,
  }));

  parsedData.certifications = getSheetData(workbook, ["Certifications", "Certification", "Certificates"]).map((row) => ({
    id: generateId(),
    name: getValue(row, "name"),
    issuer: getValue(row, "issuer"),
    date: getValue(row, "date"),
    url: getValue(row, "url"),
  })).filter((row) => row.name || row.issuer);

  return validateParsedData(parsedData);
}

function applyPersonalInfoLine(parsedData: Partial<CvData>, key: string, value: string) {
  if (!parsedData.personalInfo) parsedData.personalInfo = { ...emptyCvData.personalInfo };
  const normalized = normalizeKey(key);
  if (fieldAliases.fullName.some((alias) => normalizeKey(alias) === normalized)) parsedData.personalInfo.fullName = value;
  if (fieldAliases.email.some((alias) => normalizeKey(alias) === normalized)) parsedData.personalInfo.email = value;
  if (fieldAliases.phone.some((alias) => normalizeKey(alias) === normalized)) parsedData.personalInfo.phone = value;
  if (fieldAliases.location.some((alias) => normalizeKey(alias) === normalized)) parsedData.personalInfo.location = value;
  if (fieldAliases.website.some((alias) => normalizeKey(alias) === normalized)) parsedData.personalInfo.website = value;
  if (fieldAliases.linkedin.some((alias) => normalizeKey(alias) === normalized)) parsedData.personalInfo.linkedin = value;
  if (fieldAliases.github.some((alias) => normalizeKey(alias) === normalized)) parsedData.personalInfo.github = value;
}

export async function parseText(text: string): Promise<Partial<CvData>> {
  const lines = text.split("\n").map((line) => line.trim());
  const parsedData: Partial<CvData> = { ...emptyCvData };
  let currentSection = "";

  for (const line of lines) {
    if (!line) continue;

    const sectionMatch = line.match(/^\[(.*)\]$/);
    if (sectionMatch) {
      currentSection = normalizeKey(sectionMatch[1]);
      continue;
    }

    const [rawKey, ...values] = line.split(":");
    const value = values.join(":").trim();
    const key = rawKey.trim();
    const normalizedSection = currentSection;

    if (!values.length && line.startsWith("-") && normalizedSection === "experience" && parsedData.experience?.length) {
      const current = parsedData.experience[parsedData.experience.length - 1];
      current.description = [current.description, line].filter(Boolean).join("\n");
      continue;
    }

    if (normalizedSection === "personalinfo" || normalizedSection === "basicinfo" || normalizedSection === "profile") {
      applyPersonalInfoLine(parsedData, key, value);
    } else if (normalizedSection === "summary") {
      parsedData.summary = [parsedData.summary, line].filter(Boolean).join("\n");
    } else if (normalizedSection === "about" || normalizedSection === "aboutme") {
      parsedData.about = [parsedData.about, line].filter(Boolean).join("\n");
    } else if (normalizedSection === "intro" || normalizedSection === "introduction") {
      parsedData.intro = [parsedData.intro, line].filter(Boolean).join("\n");
    } else if (normalizedSection === "experience" || normalizedSection === "workexperience") {
      if (!parsedData.experience) parsedData.experience = [];
      let current = parsedData.experience[parsedData.experience.length - 1];

      if (!current || (normalizeKey(key) === "company" && current.company)) {
        current = {
          id: generateId(),
          company: "",
          position: "",
          startDate: "",
          endDate: "",
          current: false,
          description: "",
        };
        parsedData.experience.push(current);
      }

      const normalizedKey = normalizeKey(key);
      if (fieldAliases.company.some((alias) => normalizeKey(alias) === normalizedKey)) current.company = value;
      else if (fieldAliases.position.some((alias) => normalizeKey(alias) === normalizedKey)) current.position = value;
      else if (fieldAliases.startDate.some((alias) => normalizeKey(alias) === normalizedKey)) current.startDate = value;
      else if (fieldAliases.endDate.some((alias) => normalizeKey(alias) === normalizedKey)) current.endDate = value;
      else if (fieldAliases.current.some((alias) => normalizeKey(alias) === normalizedKey)) current.current = truthyValue(value);
      else if (fieldAliases.location.some((alias) => normalizeKey(alias) === normalizedKey)) current.description = [current.description, `Location: ${value}`].filter(Boolean).join("\n");
      else if (fieldAliases.description.some((alias) => normalizeKey(alias) === normalizedKey)) current.description = [current.description, value].filter(Boolean).join("\n");
    } else if (normalizedSection === "education" || normalizedSection === "academic") {
      if (!parsedData.education) parsedData.education = [];
      let current = parsedData.education[parsedData.education.length - 1];

      if (!current || (normalizeKey(key) === "institution" && current.institution)) {
        current = {
          id: generateId(),
          institution: "",
          degree: "",
          fieldOfStudy: "",
          startDate: "",
          endDate: "",
          current: false,
          score: "",
          location: "",
          highlights: "",
        };
        parsedData.education.push(current);
      }

      const normalizedKey = normalizeKey(key);
      if (fieldAliases.institution.some((alias) => normalizeKey(alias) === normalizedKey)) current.institution = value;
      else if (fieldAliases.degree.some((alias) => normalizeKey(alias) === normalizedKey)) current.degree = value;
      else if (fieldAliases.fieldOfStudy.some((alias) => normalizeKey(alias) === normalizedKey)) current.fieldOfStudy = value;
      else if (fieldAliases.startDate.some((alias) => normalizeKey(alias) === normalizedKey)) current.startDate = value;
      else if (fieldAliases.endDate.some((alias) => normalizeKey(alias) === normalizedKey)) current.endDate = value;
      else if (fieldAliases.current.some((alias) => normalizeKey(alias) === normalizedKey)) current.current = truthyValue(value);
      else if (fieldAliases.score.some((alias) => normalizeKey(alias) === normalizedKey)) current.score = value;
      else if (fieldAliases.location.some((alias) => normalizeKey(alias) === normalizedKey)) current.location = value;
      else if (fieldAliases.highlights.some((alias) => normalizeKey(alias) === normalizedKey)) current.highlights = value;
    } else if (!currentSection && values.length) {
      applyPersonalInfoLine(parsedData, key, value);
    }
  }

  return validateParsedData(parsedData);
}
