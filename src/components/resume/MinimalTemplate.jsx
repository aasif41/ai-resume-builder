import React from 'react';
import { formatDate } from '../../utils/formatters';

export default function MinimalTemplate({ data }) {
  const { personal, education, experience, skills, projects, certifications, achievements } = data;

  return (
    <div className="w-full bg-white text-gray-700 p-10" style={{ fontSize: '10.5px', lineHeight: '1.6', fontFamily: 'Inter, sans-serif' }}>
      {/* Name */}
      <h1 className="text-[28px] font-light text-gray-900 tracking-tight">{personal.fullName}</h1>
      <p className="text-[10px] text-gray-400 mt-1 tracking-wide">
        {[personal.email, personal.phone, personal.location].filter(Boolean).join(' · ')}
      </p>
      <div className="w-full h-px bg-gray-200 mt-4 mb-5" />

      {/* Summary */}
      {personal.summary && (
        <div className="mb-6">
          <h2 className="text-[8px] uppercase tracking-[3px] text-gray-400 font-medium mb-2">Summary</h2>
          <p className="text-[10.5px] text-gray-600 leading-relaxed">{personal.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-[8px] uppercase tracking-[3px] text-gray-400 font-medium mb-3">Experience</h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-semibold text-[11px] text-gray-900">{exp.role}</h3>
                  <span className="text-[9px] text-gray-400 flex-shrink-0 ml-2">
                    {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
                <p className="text-[10px] text-gray-500 mb-1">{exp.company}</p>
                {exp.bullets?.length > 0 && (
                  <ul className="space-y-0.5">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="text-[10px] text-gray-600 flex gap-1.5">
                        <span className="text-gray-300 mt-0.5">—</span>
                        <span>{b}</span>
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
        <div className="mb-6">
          <h2 className="text-[8px] uppercase tracking-[3px] text-gray-400 font-medium mb-3">Education</h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id}>
                <h3 className="font-semibold text-[11px] text-gray-900">{edu.degree} in {edu.field}</h3>
                <p className="text-[10px] text-gray-500">{edu.institution} · {edu.startYear}–{edu.endYear}{edu.gpa ? ` · ${edu.gpa}` : ''}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.technical.length > 0 && (
        <div className="mb-6">
          <h2 className="text-[8px] uppercase tracking-[3px] text-gray-400 font-medium mb-2">Skills</h2>
          <p className="text-[10.5px] text-gray-600">{skills.technical.join(' · ')}</p>
          {skills.tools.length > 0 && (
            <p className="text-[10px] text-gray-500 mt-1">Tools: {skills.tools.join(' · ')}</p>
          )}
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-[8px] uppercase tracking-[3px] text-gray-400 font-medium mb-3">Projects</h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id}>
                <h3 className="font-semibold text-[11px] text-gray-900">{proj.name}</h3>
                <p className="text-[10px] text-gray-600">{proj.description}</p>
                {proj.techStack?.length > 0 && (
                  <p className="text-[9px] text-gray-400 mt-0.5">{proj.techStack.join(' · ')}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div className="mb-6">
          <h2 className="text-[8px] uppercase tracking-[3px] text-gray-400 font-medium mb-2">Certifications</h2>
          {certifications.map((cert) => (
            <p key={cert.id} className="text-[10px] text-gray-600 mb-0.5">
              {cert.name} · {cert.issuer}
            </p>
          ))}
        </div>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <div>
          <h2 className="text-[8px] uppercase tracking-[3px] text-gray-400 font-medium mb-2">Achievements</h2>
          <ul className="space-y-0.5">
            {achievements.map((a, i) => (
              <li key={i} className="text-[10px] text-gray-600 flex gap-1.5">
                <span className="text-gray-300 mt-0.5">—</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
