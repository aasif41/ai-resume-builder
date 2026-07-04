import React from 'react';
import { formatDate } from '../../utils/formatters';

export default function ClassicTemplate({ data }) {
  const { personal, education, experience, skills, projects, certifications, achievements } = data;

  return (
    <div className="w-full bg-white text-gray-900 font-serif p-8" style={{ fontSize: '11px', lineHeight: '1.6' }}>
      {/* Header */}
      <div className="text-center mb-4">
        <h1 className="text-2xl font-bold tracking-wide">{personal.fullName}</h1>
        <p className="text-sm text-gray-600 mt-0.5">{personal.title}</p>
        <p className="text-[10px] text-gray-500 mt-1">
          {[personal.email, personal.phone, personal.location].filter(Boolean).join(' | ')}
        </p>
        {(personal.linkedin || personal.github || personal.website) && (
          <p className="text-[10px] text-gray-500 mt-0.5">
            {[personal.linkedin && 'LinkedIn', personal.github && 'GitHub', personal.website && 'Website'].filter(Boolean).join(' | ')}
          </p>
        )}
      </div>

      {/* Summary */}
      {personal.summary && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b-2 border-gray-800 pb-1 mb-2">Professional Summary</h2>
          <p className="text-[10.5px] text-gray-700">{personal.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b-2 border-gray-800 pb-1 mb-2">Professional Experience</h2>
          <div className="space-y-3">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-[11px]">{exp.role} — {exp.company}</h3>
                  <span className="text-[9px] text-gray-500 flex-shrink-0 ml-2">
                    {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
                {exp.description && <p className="text-[10px] text-gray-600 mt-0.5 italic">{exp.description}</p>}
                {exp.bullets?.length > 0 && (
                  <ul className="mt-1 space-y-0.5">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="text-[10px] text-gray-700 flex gap-1.5">
                        <span className="mt-0.5">•</span> <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b-2 border-gray-800 pb-1 mb-2">Education</h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-[11px]">{edu.institution}</h3>
                  <span className="text-[9px] text-gray-500 flex-shrink-0 ml-2">{edu.startYear} — {edu.endYear}</span>
                </div>
                <p className="text-[10px] text-gray-600">{edu.degree} in {edu.field}{edu.gpa ? ` — GPA: ${edu.gpa}` : ''}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {(skills.technical.length > 0 || skills.tools.length > 0) && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b-2 border-gray-800 pb-1 mb-2">Skills</h2>
          {skills.technical.length > 0 && (
            <p className="text-[10px] text-gray-700 mb-0.5"><span className="font-semibold">Technical:</span> {skills.technical.join(', ')}</p>
          )}
          {skills.tools.length > 0 && (
            <p className="text-[10px] text-gray-700 mb-0.5"><span className="font-semibold">Tools:</span> {skills.tools.join(', ')}</p>
          )}
          {skills.soft.length > 0 && (
            <p className="text-[10px] text-gray-700 mb-0.5"><span className="font-semibold">Soft Skills:</span> {skills.soft.join(', ')}</p>
          )}
          {skills.languages.length > 0 && (
            <p className="text-[10px] text-gray-700"><span className="font-semibold">Languages:</span> {skills.languages.join(', ')}</p>
          )}
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b-2 border-gray-800 pb-1 mb-2">Projects</h2>
          <div className="space-y-2">
            {projects.map((proj) => (
              <div key={proj.id}>
                <h3 className="font-bold text-[11px]">{proj.name}</h3>
                <p className="text-[10px] text-gray-600">{proj.description}</p>
                <p className="text-[9px] text-gray-500 mt-0.5">Technologies: {proj.techStack?.join(', ')}</p>
                {proj.highlights?.length > 0 && (
                  <ul className="mt-0.5 space-y-0.5">
                    {proj.highlights.map((h, i) => (
                      <li key={i} className="text-[10px] text-gray-700 flex gap-1.5">
                        <span className="mt-0.5">•</span> <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b-2 border-gray-800 pb-1 mb-2">Certifications</h2>
          {certifications.map((cert) => (
            <p key={cert.id} className="text-[10px] text-gray-700 mb-0.5">
              <span className="font-semibold">{cert.name}</span> — {cert.issuer} ({formatDate(cert.date)})
            </p>
          ))}
        </div>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider border-b-2 border-gray-800 pb-1 mb-2">Achievements</h2>
          <ul className="space-y-0.5">
            {achievements.map((a, i) => (
              <li key={i} className="text-[10px] text-gray-700 flex gap-1.5">
                <span className="mt-0.5">•</span> <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
