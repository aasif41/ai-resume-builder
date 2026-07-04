import React from 'react';
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  pdf,
  Font,
  Link,
} from '@react-pdf/renderer';

const colors = {
  modern: { primary: '#4F46E5', secondary: '#7C3AED', sidebar: '#1e1b4b', text: '#1f2937' },
  classic: { primary: '#1f2937', secondary: '#374151', sidebar: '#ffffff', text: '#111827' },
  minimal: { primary: '#6b7280', secondary: '#9ca3af', sidebar: '#ffffff', text: '#374151' },
};

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const [year, month] = dateStr.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return month ? `${months[parseInt(month,10)-1]} ${year}` : year;
};

const styles = StyleSheet.create({
  page: { fontFamily: 'Helvetica', fontSize: 10, padding: 0 },
  modernContainer: { flexDirection: 'row', flexGrow: 1 },
  sidebar: { width: '35%', padding: 24, color: '#ffffff' },
  main: { width: '65%', padding: 24 },
  singleCol: { padding: 30 },
  name: { fontFamily: 'Helvetica-Bold', fontSize: 22, marginBottom: 2 },
  title: { fontFamily: 'Helvetica', fontSize: 12, marginBottom: 12, opacity: 0.9 },
  sectionTitle: { fontFamily: 'Helvetica-Bold', fontSize: 12, marginBottom: 8, marginTop: 14, textTransform: 'uppercase', letterSpacing: 1 },
  sectionDivider: { borderBottomWidth: 1, borderBottomColor: '#e5e7eb', marginBottom: 8 },
  text: { fontFamily: 'Helvetica', fontSize: 9, marginBottom: 3 },
  smallText: { fontFamily: 'Helvetica', fontSize: 8, opacity: 0.7, marginBottom: 2 },
  bullet: { fontFamily: 'Helvetica', fontSize: 9, marginBottom: 2, paddingLeft: 8 },
  contactItem: { fontFamily: 'Helvetica', fontSize: 8, marginBottom: 4, opacity: 0.9 },
  skillPill: { fontFamily: 'Helvetica', fontSize: 8, marginBottom: 3, opacity: 0.9 },
  entryHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 2 },
  entryTitle: { fontFamily: 'Helvetica-Bold', fontSize: 10 },
  entrySubtitle: { fontFamily: 'Helvetica', fontSize: 9, opacity: 0.7 },
  link: { fontFamily: 'Helvetica', color: '#4F46E5', fontSize: 8, textDecoration: 'none' },
});

function ModernPDF({ data }) {
  const c = colors.modern;
  const technicalSkills = data.skills?.technical || [];
  const toolSkills = data.skills?.tools || [];
  const languageSkills = data.skills?.languages || [];
  const experienceList = data.experience || [];
  const educationList = data.education || [];
  const projectList = data.projects || [];
  const certificationList = data.certifications || [];
  const achievementList = data.achievements || [];

  return (
    <Page size="A4" style={styles.page}>
      <View style={styles.modernContainer}>
        <View style={[styles.sidebar, { backgroundColor: c.sidebar }]}>
          <Text style={[styles.name, { color: '#fff' }]}>{data.personal?.fullName}</Text>
          <Text style={[styles.title, { color: '#c7d2fe' }]}>{data.personal?.title}</Text>

          <Text style={[styles.sectionTitle, { color: '#a5b4fc', fontSize: 9 }]}>Contact</Text>
          {data.personal?.email && <Text style={styles.contactItem}>{data.personal.email}</Text>}
          {data.personal?.phone && <Text style={styles.contactItem}>{data.personal.phone}</Text>}
          {data.personal?.location && <Text style={styles.contactItem}>{data.personal.location}</Text>}
          {data.personal?.linkedin && <Text style={styles.contactItem}>LinkedIn</Text>}
          {data.personal?.github && <Text style={styles.contactItem}>GitHub</Text>}

          {technicalSkills.length > 0 && (
            <>
              <Text style={[styles.sectionTitle, { color: '#a5b4fc', fontSize: 9 }]}>Skills</Text>
              {technicalSkills.map((s, i) => <Text key={i} style={styles.skillPill}>• {s}</Text>)}
            </>
          )}

          {toolSkills.length > 0 && (
            <>
              <Text style={[styles.sectionTitle, { color: '#a5b4fc', fontSize: 9 }]}>Tools</Text>
              {toolSkills.map((s, i) => <Text key={i} style={styles.skillPill}>• {s}</Text>)}
            </>
          )}

          {languageSkills.length > 0 && (
            <>
              <Text style={[styles.sectionTitle, { color: '#a5b4fc', fontSize: 9 }]}>Languages</Text>
              {languageSkills.map((s, i) => <Text key={i} style={styles.skillPill}>• {s}</Text>)}
            </>
          )}
        </View>

        <View style={styles.main}>
          {data.personal?.summary && (
            <>
              <Text style={[styles.sectionTitle, { color: c.primary }]}>Summary</Text>
              <View style={styles.sectionDivider} />
              <Text style={styles.text}>{data.personal.summary}</Text>
            </>
          )}

          {experienceList.length > 0 && (
            <>
              <Text style={[styles.sectionTitle, { color: c.primary }]}>Experience</Text>
              <View style={styles.sectionDivider} />
              {experienceList.map((exp) => (
                <View key={exp.id} style={{ marginBottom: 10 }}>
                  <View style={styles.entryHeader}>
                    <Text style={styles.entryTitle}>{exp.role}</Text>
                    <Text style={styles.smallText}>{formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}</Text>
                  </View>
                  <Text style={styles.entrySubtitle}>{exp.company}</Text>
                  {exp.description && <Text style={styles.text}>{exp.description}</Text>}
                  {exp.bullets?.map((b, i) => <Text key={i} style={styles.bullet}>• {b}</Text>)}
                </View>
              ))}
            </>
          )}

          {educationList.length > 0 && (
            <>
              <Text style={[styles.sectionTitle, { color: c.primary }]}>Education</Text>
              <View style={styles.sectionDivider} />
              {educationList.map((edu) => (
                <View key={edu.id} style={{ marginBottom: 8 }}>
                  <View style={styles.entryHeader}>
                    <Text style={styles.entryTitle}>{edu.degree} in {edu.field}</Text>
                    <Text style={styles.smallText}>{edu.startYear} — {edu.endYear}</Text>
                  </View>
                  <Text style={styles.entrySubtitle}>{edu.institution}{edu.gpa ? ` | GPA: ${edu.gpa}` : ''}</Text>
                </View>
              ))}
            </>
          )}

          {projectList.length > 0 && (
            <>
              <Text style={[styles.sectionTitle, { color: c.primary }]}>Projects</Text>
              <View style={styles.sectionDivider} />
              {projectList.map((proj) => (
                <View key={proj.id} style={{ marginBottom: 8 }}>
                  <Text style={styles.entryTitle}>{proj.name}</Text>
                  <Text style={styles.text}>{proj.description}</Text>
                  <Text style={styles.smallText}>Tech: {(proj.techStack || []).join(', ')}</Text>
                  {proj.highlights?.map((h, i) => <Text key={i} style={styles.bullet}>• {h}</Text>)}
                </View>
              ))}
            </>
          )}

          {certificationList.length > 0 && (
            <>
              <Text style={[styles.sectionTitle, { color: c.primary }]}>Certifications</Text>
              <View style={styles.sectionDivider} />
              {certificationList.map((cert) => (
                <View key={cert.id} style={{ marginBottom: 4 }}>
                  <Text style={styles.entryTitle}>{cert.name}</Text>
                  <Text style={styles.smallText}>{cert.issuer} | {formatDate(cert.date)}</Text>
                </View>
              ))}
            </>
          )}

          {achievementList.length > 0 && (
            <>
              <Text style={[styles.sectionTitle, { color: c.primary }]}>Achievements</Text>
              <View style={styles.sectionDivider} />
              {achievementList.map((a, i) => <Text key={i} style={styles.bullet}>• {a}</Text>)}
            </>
          )}
        </View>
      </View>
    </Page>
  );
}

function ClassicPDF({ data }) {
  const technicalSkills = data.skills?.technical || [];
  const toolSkills = data.skills?.tools || [];
  const softSkills = data.skills?.soft || [];
  const languageSkills = data.skills?.languages || [];
  const experienceList = data.experience || [];
  const educationList = data.education || [];
  const projectList = data.projects || [];
  const certificationList = data.certifications || [];
  const achievementList = data.achievements || [];

  return (
    <Page size="A4" style={[styles.page, styles.singleCol]}>
      <View style={{ alignItems: 'center', marginBottom: 16 }}>
        <Text style={[styles.name, { textAlign: 'center' }]}>{data.personal?.fullName}</Text>
        <Text style={[styles.title, { textAlign: 'center', color: '#4b5563' }]}>{data.personal?.title}</Text>
        <Text style={[styles.smallText, { textAlign: 'center' }]}>
          {[data.personal?.email, data.personal?.phone, data.personal?.location].filter(Boolean).join(' | ')}
        </Text>
      </View>

      {data.personal?.summary && (
        <>
          <Text style={[styles.sectionTitle, { color: '#1f2937' }]}>Professional Summary</Text>
          <View style={[styles.sectionDivider, { borderBottomColor: '#1f2937' }]} />
          <Text style={styles.text}>{data.personal.summary}</Text>
        </>
      )}

      {experienceList.length > 0 && (
        <>
          <Text style={[styles.sectionTitle, { color: '#1f2937' }]}>Experience</Text>
          <View style={[styles.sectionDivider, { borderBottomColor: '#1f2937' }]} />
          {experienceList.map((exp) => (
            <View key={exp.id} style={{ marginBottom: 10 }}>
              <View style={styles.entryHeader}>
                <Text style={styles.entryTitle}>{exp.role} — {exp.company}</Text>
                <Text style={styles.smallText}>{formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}</Text>
              </View>
              {exp.bullets?.map((b, i) => <Text key={i} style={styles.bullet}>• {b}</Text>)}
            </View>
          ))}
        </>
      )}

      {educationList.length > 0 && (
        <>
          <Text style={[styles.sectionTitle, { color: '#1f2937' }]}>Education</Text>
          <View style={[styles.sectionDivider, { borderBottomColor: '#1f2937' }]} />
          {educationList.map((edu) => (
            <View key={edu.id} style={{ marginBottom: 6 }}>
              <View style={styles.entryHeader}>
                <Text style={styles.entryTitle}>{edu.institution}</Text>
                <Text style={styles.smallText}>{edu.startYear} — {edu.endYear}</Text>
              </View>
              <Text style={styles.entrySubtitle}>{edu.degree} in {edu.field}{edu.gpa ? ` — GPA: ${edu.gpa}` : ''}</Text>
            </View>
          ))}
        </>
      )}

      {(technicalSkills.length > 0 || toolSkills.length > 0 || softSkills.length > 0 || languageSkills.length > 0) && (
        <>
          <Text style={[styles.sectionTitle, { color: '#1f2937' }]}>Skills</Text>
          <View style={[styles.sectionDivider, { borderBottomColor: '#1f2937' }]} />
          {technicalSkills.length > 0 && <Text style={styles.text}>Technical: {technicalSkills.join(', ')}</Text>}
          {toolSkills.length > 0 && <Text style={styles.text}>Tools: {toolSkills.join(', ')}</Text>}
          {softSkills.length > 0 && <Text style={styles.text}>Soft Skills: {softSkills.join(', ')}</Text>}
          {languageSkills.length > 0 && <Text style={styles.text}>Languages: {languageSkills.join(', ')}</Text>}
        </>
      )}

      {projectList.length > 0 && (
        <>
          <Text style={[styles.sectionTitle, { color: '#1f2937' }]}>Projects</Text>
          <View style={[styles.sectionDivider, { borderBottomColor: '#1f2937' }]} />
          {projectList.map((proj) => (
            <View key={proj.id} style={{ marginBottom: 8 }}>
              <Text style={styles.entryTitle}>{proj.name}</Text>
              <Text style={styles.text}>{proj.description}</Text>
              {proj.highlights?.map((h, i) => <Text key={i} style={styles.bullet}>• {h}</Text>)}
            </View>
          ))}
        </>
      )}

      {certificationList.length > 0 && (
        <>
          <Text style={[styles.sectionTitle, { color: '#1f2937' }]}>Certifications</Text>
          <View style={[styles.sectionDivider, { borderBottomColor: '#1f2937' }]} />
          {certificationList.map((cert) => (
            <Text key={cert.id} style={styles.text}>{cert.name} — {cert.issuer} ({formatDate(cert.date)})</Text>
          ))}
        </>
      )}

      {achievementList.length > 0 && (
        <>
          <Text style={[styles.sectionTitle, { color: '#1f2937' }]}>Achievements</Text>
          <View style={[styles.sectionDivider, { borderBottomColor: '#1f2937' }]} />
          {achievementList.map((a, i) => <Text key={i} style={styles.bullet}>• {a}</Text>)}
        </>
      )}
    </Page>
  );
}

function MinimalPDF({ data }) {
  const technicalSkills = data.skills?.technical || [];
  const experienceList = data.experience || [];
  const educationList = data.education || [];
  const projectList = data.projects || [];

  return (
    <Page size="A4" style={[styles.page, { padding: 40 }]}>
      <Text style={[styles.name, { fontSize: 26, color: '#111827' }]}>{data.personal?.fullName}</Text>
      <Text style={{ fontSize: 9, color: '#9ca3af', marginBottom: 4 }}>
        {[data.personal?.email, data.personal?.phone, data.personal?.location].filter(Boolean).join(' · ')}
      </Text>
      <View style={{ borderBottomWidth: 0.5, borderBottomColor: '#d1d5db', marginBottom: 16, marginTop: 8 }} />

      {data.personal?.summary && (
        <>
          <Text style={{ fontSize: 8, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 4 }}>SUMMARY</Text>
          <Text style={[styles.text, { marginBottom: 12 }]}>{data.personal.summary}</Text>
        </>
      )}

      {experienceList.length > 0 && (
        <>
          <Text style={{ fontSize: 8, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 4, marginTop: 8 }}>EXPERIENCE</Text>
          {experienceList.map((exp) => (
            <View key={exp.id} style={{ marginBottom: 10 }}>
              <View style={styles.entryHeader}>
                <Text style={[styles.entryTitle, { color: '#111827' }]}>{exp.role}</Text>
                <Text style={[styles.smallText, { color: '#9ca3af' }]}>{formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}</Text>
              </View>
              <Text style={[styles.entrySubtitle, { color: '#6b7280' }]}>{exp.company}</Text>
              {exp.bullets?.map((b, i) => <Text key={i} style={[styles.bullet, { color: '#374151' }]}>• {b}</Text>)}
            </View>
          ))}
        </>
      )}

      {educationList.length > 0 && (
        <>
          <Text style={{ fontSize: 8, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 4, marginTop: 8 }}>EDUCATION</Text>
          {educationList.map((edu) => (
            <View key={edu.id} style={{ marginBottom: 6 }}>
              <Text style={[styles.entryTitle, { color: '#111827' }]}>{edu.degree} in {edu.field}</Text>
              <Text style={[styles.entrySubtitle, { color: '#6b7280' }]}>{edu.institution} · {edu.startYear}–{edu.endYear}</Text>
            </View>
          ))}
        </>
      )}

      {technicalSkills.length > 0 && (
        <>
          <Text style={{ fontSize: 8, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 4, marginTop: 8 }}>SKILLS</Text>
          <Text style={[styles.text, { color: '#374151' }]}>{technicalSkills.join(' · ')}</Text>
        </>
      )}

      {projectList.length > 0 && (
        <>
          <Text style={{ fontSize: 8, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 4, marginTop: 8 }}>PROJECTS</Text>
          {projectList.map((proj) => (
            <View key={proj.id} style={{ marginBottom: 6 }}>
              <Text style={[styles.entryTitle, { color: '#111827' }]}>{proj.name}</Text>
              <Text style={[styles.text, { color: '#374151' }]}>{proj.description}</Text>
            </View>
          ))}
        </>
      )}
    </Page>
  );
}

function ResumePDFDocument({ data, template }) {
  return (
    <Document>
      {template === 'classic' ? <ClassicPDF data={data} /> :
       template === 'minimal' ? <MinimalPDF data={data} /> :
       <ModernPDF data={data} />}
    </Document>
  );
}

export async function generatePDF(resumeData, template = 'modern') {
  const doc = <ResumePDFDocument data={resumeData} template={template} />;
  const blob = await pdf(doc).toBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeName = resumeData.personal?.fullName?.replace(/[^a-zA-Z0-9]/g, '-') || 'resume';
  link.href = url;
  link.download = `${safeName}-resume.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export { ResumePDFDocument };
