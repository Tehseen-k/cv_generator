import React from 'react';
import { CvData } from '@/types/cv';

// ─── Public API used by /print pages ─────────────────────────────────────────
export type TemplateId = 'modern' | 'classic' | 'minimal';

export function TemplatePreview({
  templateId,
  data,
}: {
  templateId: TemplateId;
  data: CvData;
}) {
  // For now all template ids render the same Modern layout.
  // Swap in ClassicTemplate / MinimalTemplate here when they are built.
  return <ModernTemplate data={data} templateId={templateId} />;
}

interface TemplateProps {
  data: CvData;
  templateId?: TemplateId;
}

// ─── Shared helpers ───────────────────────────────────────────────────────────
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <h2 className="text-[11px] font-bold tracking-[0.18em] uppercase text-indigo-600 whitespace-nowrap">
        {children}
      </h2>
      <div className="flex-1 h-px bg-indigo-100" />
    </div>
  );
}

export function ModernTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experience, education, projects, skills, certifications } = data;
  const hasName = personalInfo.fullName?.trim();

  const contactItems = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
    personalInfo.linkedin,
    personalInfo.github,
    personalInfo.website,
  ].filter(Boolean);

  return (
    <div
      id="cv-preview"
      className="bg-white font-sans text-slate-800 w-full min-h-[1123px] shadow-lg"
      style={{ fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}
    >
      {/* ── Header ── */}
      <div className="bg-gradient-to-r from-indigo-700 to-indigo-500 px-10 py-8 text-white">
        <h1 className="text-3xl font-extrabold tracking-tight mb-1">
          {hasName || 'Your Name'}
        </h1>
        {personalInfo.location && (
          <p className="text-indigo-200 text-sm mb-3">{personalInfo.location}</p>
        )}
        {contactItems.length > 0 && (
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-indigo-100">
            {personalInfo.email    && <span>✉ {personalInfo.email}</span>}
            {personalInfo.phone    && <span>📞 {personalInfo.phone}</span>}
            {personalInfo.linkedin && <span>in {personalInfo.linkedin}</span>}
            {personalInfo.github   && <span>⌥ {personalInfo.github}</span>}
            {personalInfo.website  && <span>🌐 {personalInfo.website}</span>}
          </div>
        )}
      </div>

      <div className="px-10 py-8 space-y-8">
        {/* ── Summary ── */}
        {summary && (
          <section>
            <SectionTitle>Professional Summary</SectionTitle>
            <p className="text-sm leading-relaxed text-slate-700">{summary}</p>
          </section>
        )}

        {/* ── Experience ── */}
        {experience.length > 0 && (
          <section>
            <SectionTitle>Work Experience</SectionTitle>
            <div className="space-y-5">
              {experience.map(exp => (
                <div key={exp.id} className="relative pl-4 border-l-2 border-indigo-100">
                  <div className="flex flex-wrap justify-between items-baseline gap-2 mb-0.5">
                    <h3 className="font-bold text-slate-900 text-sm">{exp.position || 'Position'}</h3>
                    <span className="text-xs text-slate-400 font-medium shrink-0">
                      {exp.startDate}{exp.startDate ? ' – ' : ''}{exp.current ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-indigo-500 mb-1.5">{exp.company}</p>
                  {exp.description && (
                    <p className="text-xs leading-relaxed text-slate-600 whitespace-pre-wrap">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Education ── */}
        {education.length > 0 && (
          <section>
            <SectionTitle>Education</SectionTitle>
            <div className="space-y-4">
              {education.map(edu => (
                <div key={edu.id} className="relative pl-4 border-l-2 border-indigo-100">
                  <div className="flex flex-wrap justify-between items-baseline gap-2 mb-0.5">
                    <h3 className="font-bold text-slate-900 text-sm">
                      {edu.degree}{edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : ''}
                    </h3>
                    <span className="text-xs text-slate-400 font-medium shrink-0">
                      {edu.startDate}{edu.startDate ? ' – ' : ''}{edu.current ? 'Present' : edu.endDate}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-indigo-500">
                    {edu.institution}{edu.location ? ` · ${edu.location}` : ''}
                  </p>
                  {edu.score && (
                    <p className="text-xs text-slate-500 mt-0.5">GPA / Score: {edu.score}</p>
                  )}
                  {edu.highlights && (
                    <p className="text-xs leading-relaxed text-slate-600 mt-1 whitespace-pre-wrap">{edu.highlights}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Projects ── */}
        {projects.length > 0 && (
          <section>
            <SectionTitle>Projects</SectionTitle>
            <div className="space-y-4">
              {projects.map(proj => (
                <div key={proj.id} className="relative pl-4 border-l-2 border-indigo-100">
                  <div className="flex flex-wrap justify-between items-baseline gap-2 mb-0.5">
                    <h3 className="font-bold text-slate-900 text-sm">{proj.name}</h3>
                    {proj.url && (
                      <span className="text-xs text-indigo-400">{proj.url}</span>
                    )}
                  </div>
                  {proj.description && (
                    <p className="text-xs leading-relaxed text-slate-600 mb-1">{proj.description}</p>
                  )}
                  {proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {proj.technologies.map(t => (
                        <span key={t} className="text-[10px] bg-indigo-50 text-indigo-700 rounded px-1.5 py-0.5 font-medium border border-indigo-100">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Skills ── */}
        {skills.length > 0 && (
          <section>
            <SectionTitle>Skills</SectionTitle>
            <div className="space-y-2">
              {skills.map(skill => (
                <div key={skill.id} className="flex gap-3 items-start text-sm">
                  <span className="text-xs font-bold text-slate-700 shrink-0 w-36 mt-0.5">{skill.category}</span>
                  <div className="flex flex-wrap gap-1">
                    {skill.items.map((item, i) => (
                      <span key={i} className="text-[11px] bg-slate-100 text-slate-700 rounded px-2 py-0.5 font-medium">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Certifications ── */}
        {certifications.length > 0 && (
          <section>
            <SectionTitle>Certifications</SectionTitle>
            <div className="space-y-2">
              {certifications.map(cert => (
                <div key={cert.id} className="flex flex-wrap justify-between items-baseline gap-2">
                  <div>
                    <span className="text-sm font-semibold text-slate-900">{cert.name}</span>
                    <span className="text-xs text-slate-500 ml-2">· {cert.issuer}</span>
                  </div>
                  <span className="text-xs text-slate-400">{cert.date}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
