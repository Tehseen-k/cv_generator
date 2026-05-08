import { Document, Page, Text, View, StyleSheet, pdf } from '@react-pdf/renderer';
import { CvData } from '@/types/cv';

const INDIGO = '#4F46E5';
const INDIGO_LIGHT = '#EEF2FF';
const SLATE_900 = '#0F172A';
const SLATE_700 = '#334155';
const SLATE_500 = '#64748B';
const SLATE_100 = '#F1F5F9';
const WHITE = '#FFFFFF';

const s = StyleSheet.create({
  page: { fontFamily: 'Helvetica', backgroundColor: WHITE, paddingBottom: 40 },

  // Header
  header: {
    backgroundColor: INDIGO,
    paddingHorizontal: 36,
    paddingTop: 28,
    paddingBottom: 24,
  },
  headerName: { fontSize: 22, fontFamily: 'Helvetica-Bold', color: WHITE, marginBottom: 3 },
  headerLocation: { fontSize: 9, color: '#C7D2FE', marginBottom: 8 },
  headerContactRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  headerContact: { fontSize: 8, color: '#E0E7FF' },

  // Body
  body: { paddingHorizontal: 36, paddingTop: 24 },

  // Section
  sectionBlock: { marginBottom: 18 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 8 },
  sectionTitle: { fontSize: 9, fontFamily: 'Helvetica-Bold', color: INDIGO, letterSpacing: 1.2, textTransform: 'uppercase' },
  sectionLine: { flex: 1, height: 1, backgroundColor: '#C7D2FE' },

  // Experience / Education items
  item: { paddingLeft: 10, borderLeftWidth: 2, borderLeftColor: INDIGO_LIGHT, marginBottom: 10 },
  itemHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 2 },
  itemTitle: { fontSize: 10, fontFamily: 'Helvetica-Bold', color: SLATE_900 },
  itemDates: { fontSize: 8, color: SLATE_500 },
  itemSubtitle: { fontSize: 9, color: INDIGO, marginBottom: 3 },
  itemBody: { fontSize: 8.5, color: SLATE_700, lineHeight: 1.5 },
  itemMeta: { fontSize: 8, color: SLATE_500, marginTop: 2 },

  // Skills
  skillRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 5 },
  skillCategory: { fontSize: 9, fontFamily: 'Helvetica-Bold', color: SLATE_700, width: 110 },
  skillChipsWrap: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  skillChip: { fontSize: 8, backgroundColor: SLATE_100, color: SLATE_700, paddingHorizontal: 5, paddingVertical: 2, borderRadius: 3 },

  // Project chips
  techChip: { fontSize: 7.5, backgroundColor: INDIGO_LIGHT, color: INDIGO, paddingHorizontal: 5, paddingVertical: 2, borderRadius: 3 },
  techRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginTop: 3 },

  // Cert row
  certRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 },
  certName: { fontSize: 9, fontFamily: 'Helvetica-Bold', color: SLATE_900 },
  certIssuer: { fontSize: 8.5, color: SLATE_500, marginLeft: 6 },
  certDate: { fontSize: 8, color: SLATE_500 },
});

// ── Section Title ─────────────────────────────────────────────────────────────
function SectionTitle({ label }: { label: string }) {
  return (
    <View style={s.sectionTitleRow}>
      <Text style={s.sectionTitle}>{label}</Text>
      <View style={s.sectionLine} />
    </View>
  );
}

// ── Document ──────────────────────────────────────────────────────────────────
function CvDocument({ data }: { data: CvData }) {
  const { personalInfo, summary, experience, education, projects, skills, certifications } = data;

  return (
    <Document>
      <Page size="A4" style={s.page}>

        {/* HEADER */}
        <View style={s.header}>
          <Text style={s.headerName}>{personalInfo.fullName || 'Your Name'}</Text>
          {personalInfo.location ? <Text style={s.headerLocation}>{personalInfo.location}</Text> : null}
          <View style={s.headerContactRow}>
            {personalInfo.email    ? <Text style={s.headerContact}>✉  {personalInfo.email}</Text> : null}
            {personalInfo.phone    ? <Text style={s.headerContact}>☏  {personalInfo.phone}</Text> : null}
            {personalInfo.linkedin ? <Text style={s.headerContact}>in  {personalInfo.linkedin}</Text> : null}
            {personalInfo.github   ? <Text style={s.headerContact}>⌥  {personalInfo.github}</Text> : null}
            {personalInfo.website  ? <Text style={s.headerContact}>🌐  {personalInfo.website}</Text> : null}
          </View>
        </View>

        {/* BODY */}
        <View style={s.body}>

          {/* Summary */}
          {summary ? (
            <View style={s.sectionBlock}>
              <SectionTitle label="Professional Summary" />
              <Text style={s.itemBody}>{summary}</Text>
            </View>
          ) : null}

          {/* Experience */}
          {experience.length > 0 ? (
            <View style={s.sectionBlock}>
              <SectionTitle label="Work Experience" />
              {experience.map((exp, i) => (
                <View key={i} style={s.item}>
                  <View style={s.itemHeaderRow}>
                    <Text style={s.itemTitle}>{exp.position}</Text>
                    <Text style={s.itemDates}>
                      {exp.startDate}{exp.startDate ? ' – ' : ''}{exp.current ? 'Present' : exp.endDate}
                    </Text>
                  </View>
                  <Text style={s.itemSubtitle}>{exp.company}</Text>
                  {exp.description ? <Text style={s.itemBody}>{exp.description}</Text> : null}
                </View>
              ))}
            </View>
          ) : null}

          {/* Education */}
          {education.length > 0 ? (
            <View style={s.sectionBlock}>
              <SectionTitle label="Education" />
              {education.map((edu, i) => (
                <View key={i} style={s.item}>
                  <View style={s.itemHeaderRow}>
                    <Text style={s.itemTitle}>
                      {edu.degree}{edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : ''}
                    </Text>
                    <Text style={s.itemDates}>
                      {edu.startDate}{edu.startDate ? ' – ' : ''}{edu.current ? 'Present' : edu.endDate}
                    </Text>
                  </View>
                  <Text style={s.itemSubtitle}>
                    {edu.institution}{edu.location ? ` · ${edu.location}` : ''}
                  </Text>
                  {edu.score ? <Text style={s.itemMeta}>GPA / Score: {edu.score}</Text> : null}
                  {edu.highlights ? <Text style={s.itemBody}>{edu.highlights}</Text> : null}
                </View>
              ))}
            </View>
          ) : null}

          {/* Projects */}
          {projects.length > 0 ? (
            <View style={s.sectionBlock}>
              <SectionTitle label="Projects" />
              {projects.map((proj, i) => (
                <View key={i} style={s.item}>
                  <View style={s.itemHeaderRow}>
                    <Text style={s.itemTitle}>{proj.name}</Text>
                    {proj.url ? <Text style={s.itemDates}>{proj.url}</Text> : null}
                  </View>
                  {proj.description ? <Text style={s.itemBody}>{proj.description}</Text> : null}
                  {proj.technologies.length > 0 ? (
                    <View style={s.techRow}>
                      {proj.technologies.map((t, ti) => (
                        <Text key={ti} style={s.techChip}>{t}</Text>
                      ))}
                    </View>
                  ) : null}
                </View>
              ))}
            </View>
          ) : null}

          {/* Skills */}
          {skills.length > 0 ? (
            <View style={s.sectionBlock}>
              <SectionTitle label="Skills" />
              {skills.map((skill, i) => (
                <View key={i} style={s.skillRow}>
                  <Text style={s.skillCategory}>{skill.category}</Text>
                  <View style={s.skillChipsWrap}>
                    {skill.items.map((item, ii) => (
                      <Text key={ii} style={s.skillChip}>{item}</Text>
                    ))}
                  </View>
                </View>
              ))}
            </View>
          ) : null}

          {/* Certifications */}
          {certifications.length > 0 ? (
            <View style={s.sectionBlock}>
              <SectionTitle label="Certifications" />
              {certifications.map((cert, i) => (
                <View key={i} style={s.certRow}>
                  <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
                    <Text style={s.certName}>{cert.name}</Text>
                    <Text style={s.certIssuer}>· {cert.issuer}</Text>
                  </View>
                  <Text style={s.certDate}>{cert.date}</Text>
                </View>
              ))}
            </View>
          ) : null}

        </View>
      </Page>
    </Document>
  );
}

export const generatePdf = async (data: CvData): Promise<Blob> => {
  const blob = await pdf(<CvDocument data={data} />).toBlob();
  return blob;
};
