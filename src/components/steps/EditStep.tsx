"use client";

import { useCvStore } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import * as Tabs from "@radix-ui/react-tabs";
import { Plus, Trash2 } from "lucide-react";
import { generateId } from "@/lib/utils";
import { Certification, Education, Project, Skill } from "@/types/cv";

type ArrayKey = "experience" | "education" | "projects" | "skills" | "certifications";
type EditableItem = Record<string, unknown> & { id: string };

export default function EditStep() {
  const { data, updateData } = useCvStore();

  const handlePersonalInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateData({
      personalInfo: { ...data.personalInfo, [e.target.name]: e.target.value }
    });
  };

  const handleSummaryChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateData({ summary: e.target.value });
  };

  const handleAboutChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateData({ about: e.target.value });
  };

  const handleIntroChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateData({ intro: e.target.value });
  };

  // Generic array update helpers
  const updateArrayItem = (key: ArrayKey, id: string, field: string, value: string | boolean | string[]) => {
    const array = data[key] as unknown as EditableItem[];
    updateData({
      [key]: array.map((item) => item.id === id ? { ...item, [field]: value } : item)
    });
  };

  const removeArrayItem = (key: ArrayKey, id: string) => {
    const array = data[key] as unknown as EditableItem[];
    updateData({
      [key]: array.filter((item) => item.id !== id)
    });
  };

  const addExperience = () => {
    updateData({
      experience: [...data.experience, { id: generateId(), company: '', position: '', startDate: '', endDate: '', current: false, description: '' }]
    });
  };

  const addEducation = () => {
    const nextEducation: Education = {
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

    updateData({ education: [...data.education, nextEducation] });
  };

  const addProject = () => {
    const nextProject: Project = {
      id: generateId(),
      name: "",
      description: "",
      url: "",
      technologies: [],
    };

    updateData({ projects: [...data.projects, nextProject] });
  };

  const addSkillCategory = () => {
    const nextSkill: Skill = {
      id: generateId(),
      category: "",
      items: [],
    };

    updateData({ skills: [...data.skills, nextSkill] });
  };

  const addCertification = () => {
    const nextCertification: Certification = {
      id: generateId(),
      name: "",
      issuer: "",
      date: "",
      url: "",
    };

    updateData({ certifications: [...data.certifications, nextCertification] });
  };

  const updateProjectTechnologies = (id: string, value: string) => {
    updateArrayItem(
      "projects",
      id,
      "technologies",
      value.split(",").map((item) => item.trim()).filter(Boolean)
    );
  };

  const updateSkillItems = (id: string, value: string) => {
    updateArrayItem(
      "skills",
      id,
      "items",
      value.split(",").map((item) => item.trim()).filter(Boolean)
    );
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Edit Your Information</h2>
        <p className="text-slate-600">
          Review and complete your details. Your progress is saved automatically.
        </p>
      </div>

      <Tabs.Root defaultValue="personal" className="flex flex-col flex-1">
        <Tabs.List className="flex overflow-x-auto border-b pb-px mb-6 scrollbar-hide space-x-6">
          <Tabs.Trigger value="personal" className="pb-3 text-sm font-medium text-slate-500 data-[state=active]:text-indigo-600 data-[state=active]:border-b-2 data-[state=active]:border-indigo-600 transition-colors whitespace-nowrap">Personal Info</Tabs.Trigger>
          <Tabs.Trigger value="summary" className="pb-3 text-sm font-medium text-slate-500 data-[state=active]:text-indigo-600 data-[state=active]:border-b-2 data-[state=active]:border-indigo-600 transition-colors whitespace-nowrap">Summary</Tabs.Trigger>
          <Tabs.Trigger value="experience" className="pb-3 text-sm font-medium text-slate-500 data-[state=active]:text-indigo-600 data-[state=active]:border-b-2 data-[state=active]:border-indigo-600 transition-colors whitespace-nowrap">Experience</Tabs.Trigger>
          <Tabs.Trigger value="education" className="pb-3 text-sm font-medium text-slate-500 data-[state=active]:text-indigo-600 data-[state=active]:border-b-2 data-[state=active]:border-indigo-600 transition-colors whitespace-nowrap">Education</Tabs.Trigger>
          <Tabs.Trigger value="projects" className="pb-3 text-sm font-medium text-slate-500 data-[state=active]:text-indigo-600 data-[state=active]:border-b-2 data-[state=active]:border-indigo-600 transition-colors whitespace-nowrap">Projects</Tabs.Trigger>
          <Tabs.Trigger value="skills" className="pb-3 text-sm font-medium text-slate-500 data-[state=active]:text-indigo-600 data-[state=active]:border-b-2 data-[state=active]:border-indigo-600 transition-colors whitespace-nowrap">Skills</Tabs.Trigger>
          <Tabs.Trigger value="certifications" className="pb-3 text-sm font-medium text-slate-500 data-[state=active]:text-indigo-600 data-[state=active]:border-b-2 data-[state=active]:border-indigo-600 transition-colors whitespace-nowrap">Certifications</Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="personal" className="space-y-6 flex-1 focus:outline-none">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input id="fullName" name="fullName" value={data.personalInfo.fullName} onChange={handlePersonalInfoChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" value={data.personalInfo.email} onChange={handlePersonalInfoChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" name="phone" value={data.personalInfo.phone} onChange={handlePersonalInfoChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" name="location" value={data.personalInfo.location} onChange={handlePersonalInfoChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="linkedin">LinkedIn</Label>
              <Input id="linkedin" name="linkedin" value={data.personalInfo.linkedin || ''} onChange={handlePersonalInfoChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="website">Website</Label>
              <Input id="website" name="website" value={data.personalInfo.website || ''} onChange={handlePersonalInfoChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="github">GitHub</Label>
              <Input id="github" name="github" value={data.personalInfo.github || ''} onChange={handlePersonalInfoChange} />
            </div>
          </div>
        </Tabs.Content>

        <Tabs.Content value="summary" className="flex-1 focus:outline-none flex flex-col">
          <div className="grid gap-6">
            <div>
              <Label htmlFor="intro" className="mb-2 block">Intro</Label>
              <Textarea
                id="intro"
                value={data.intro}
                onChange={handleIntroChange}
                className="min-h-[100px]"
                placeholder="A short opening line for the top of the CV..."
              />
            </div>
            <div>
              <Label htmlFor="summary" className="mb-2 block">Professional Summary</Label>
              <Textarea 
                id="summary" 
                value={data.summary} 
                onChange={handleSummaryChange} 
                className="min-h-[180px]"
                placeholder="A concise professional summary focused on impact, strengths, and career direction..."
              />
            </div>
            <div>
              <Label htmlFor="about" className="mb-2 block">About / Profile</Label>
              <Textarea
                id="about"
                value={data.about}
                onChange={handleAboutChange}
                className="min-h-[180px]"
                placeholder="A more human profile section with your style, mindset, and background..."
              />
            </div>
          </div>
        </Tabs.Content>

        <Tabs.Content value="experience" className="flex-1 focus:outline-none space-y-6">
          {data.experience.map((exp) => (
            <div key={exp.id} className="p-4 border rounded-xl bg-slate-50/50 relative group">
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute top-2 right-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => removeArrayItem('experience', exp.id)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <Label>Company</Label>
                  <Input value={exp.company} onChange={(e) => updateArrayItem('experience', exp.id, 'company', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Position</Label>
                  <Input value={exp.position} onChange={(e) => updateArrayItem('experience', exp.id, 'position', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input value={exp.startDate} onChange={(e) => updateArrayItem('experience', exp.id, 'startDate', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input value={exp.endDate} onChange={(e) => updateArrayItem('experience', exp.id, 'endDate', e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={exp.description} onChange={(e) => updateArrayItem('experience', exp.id, 'description', e.target.value)} />
              </div>
            </div>
          ))}
          <Button onClick={addExperience} variant="outline" className="w-full border-dashed">
            <Plus className="w-4 h-4 mr-2" /> Add Experience
          </Button>
        </Tabs.Content>

        <Tabs.Content value="education" className="flex-1 focus:outline-none space-y-6">
          {data.education.map((edu) => (
            <div key={edu.id} className="p-4 border rounded-xl bg-slate-50/50 relative group">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => removeArrayItem("education", edu.id)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <Label>Institution</Label>
                  <Input value={edu.institution} onChange={(e) => updateArrayItem("education", edu.id, "institution", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Degree</Label>
                  <Input value={edu.degree} onChange={(e) => updateArrayItem("education", edu.id, "degree", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Field of Study</Label>
                  <Input value={edu.fieldOfStudy} onChange={(e) => updateArrayItem("education", edu.id, "fieldOfStudy", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input value={edu.location || ""} onChange={(e) => updateArrayItem("education", edu.id, "location", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input value={edu.startDate} onChange={(e) => updateArrayItem("education", edu.id, "startDate", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input value={edu.endDate} onChange={(e) => updateArrayItem("education", edu.id, "endDate", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Score / GPA</Label>
                  <Input value={edu.score || ""} onChange={(e) => updateArrayItem("education", edu.id, "score", e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Highlights</Label>
                <Textarea
                  value={edu.highlights || ""}
                  onChange={(e) => updateArrayItem("education", edu.id, "highlights", e.target.value)}
                  placeholder="Honors, scholarships, thesis, coursework, or leadership activities"
                />
              </div>
            </div>
          ))}
          <Button onClick={addEducation} variant="outline" className="w-full border-dashed">
            <Plus className="w-4 h-4 mr-2" /> Add Education
          </Button>
        </Tabs.Content>

        <Tabs.Content value="projects" className="flex-1 focus:outline-none space-y-6">
          {data.projects.map((project) => (
            <div key={project.id} className="p-4 border rounded-xl bg-slate-50/50 relative group">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => removeArrayItem("projects", project.id)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <Label>Project Name</Label>
                  <Input value={project.name} onChange={(e) => updateArrayItem("projects", project.id, "name", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>URL</Label>
                  <Input value={project.url || ""} onChange={(e) => updateArrayItem("projects", project.id, "url", e.target.value)} />
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <Label>Description</Label>
                <Textarea value={project.description} onChange={(e) => updateArrayItem("projects", project.id, "description", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Technologies</Label>
                <Input
                  value={project.technologies.join(", ")}
                  onChange={(e) => updateProjectTechnologies(project.id, e.target.value)}
                  placeholder="Next.js, TypeScript, Tailwind CSS"
                />
              </div>
            </div>
          ))}
          <Button onClick={addProject} variant="outline" className="w-full border-dashed">
            <Plus className="w-4 h-4 mr-2" /> Add Project
          </Button>
        </Tabs.Content>

        <Tabs.Content value="skills" className="flex-1 focus:outline-none space-y-6">
          {data.skills.map((skill) => (
            <div key={skill.id} className="p-4 border rounded-xl bg-slate-50/50 relative group">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => removeArrayItem("skills", skill.id)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Input value={skill.category} onChange={(e) => updateArrayItem("skills", skill.id, "category", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Items</Label>
                  <Input
                    value={skill.items.join(", ")}
                    onChange={(e) => updateSkillItems(skill.id, e.target.value)}
                    placeholder="React, TypeScript, Tailwind CSS"
                  />
                </div>
              </div>
            </div>
          ))}
          <Button onClick={addSkillCategory} variant="outline" className="w-full border-dashed">
            <Plus className="w-4 h-4 mr-2" /> Add Skill Category
          </Button>
        </Tabs.Content>

        <Tabs.Content value="certifications" className="flex-1 focus:outline-none space-y-6">
          {data.certifications.map((cert) => (
            <div key={cert.id} className="p-4 border rounded-xl bg-slate-50/50 relative group">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => removeArrayItem("certifications", cert.id)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input value={cert.name} onChange={(e) => updateArrayItem("certifications", cert.id, "name", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Issuer</Label>
                  <Input value={cert.issuer} onChange={(e) => updateArrayItem("certifications", cert.id, "issuer", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input value={cert.date} onChange={(e) => updateArrayItem("certifications", cert.id, "date", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>URL</Label>
                  <Input value={cert.url || ""} onChange={(e) => updateArrayItem("certifications", cert.id, "url", e.target.value)} />
                </div>
              </div>
            </div>
          ))}
          <Button onClick={addCertification} variant="outline" className="w-full border-dashed">
            <Plus className="w-4 h-4 mr-2" /> Add Certification
          </Button>
        </Tabs.Content>

      </Tabs.Root>
    </div>
  );
}
