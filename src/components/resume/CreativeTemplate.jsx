import React from 'react';
import { formatDate } from '../../utils/formatters';

export default function CreativeTemplate({ data }) {
  const { personal, education, experience, skills, projects, certifications, achievements } = data;

  return (
    <div className="w-full bg-white text-gray-800 font-sans" style={{ fontSize: '11px', lineHeight: '1.5' }}>
      {/* Header with gradient and angled cut */}
      <div
        className="relative text-white"
        style={{
          background: 'linear-gradient(135deg, #4F46E5, #7C3AED, #9333ea)',
          clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 100%)',
          padding: '40px',
          minHeight: '180px',
        }}
      >
        <h1 style={{ fontSize: '42px', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
          {personal.fullName}
        </h1>
        <p className="mt-1" style={{ fontSize: '16px', fontWeight: 500, opacity: 0.8 }}>
          {personal.title}
        </p>
        <div className="flex flex-wrap gap-x-3 mt-3" style={{ fontSize: '12px', opacity: 0.7 }}>
          {[personal.email, personal.phone, personal.location].filter(Boolean).map((item, i, arr) => (
            <span key={i}>
              {item}{i < arr.length - 1 ? ' · ' : ''}
            </span>
          ))}
        </div>
      </div>

      <div className="px-10 py-6 space-y-5" style={{ marginTop: '-10px' }}>
        {/* Summary */}
        {personal.summary && (
          <div className="border-l-4 border-indigo-600 pl-4">
            <h2 className="uppercase tracking-widest text-indigo-600 font-bold mb-1.5"
              style={{ fontSize: '11px', borderBottom: '1px solid #c7d2fe', paddingBottom: '4px' }}>
              Profile
            </h2>
            <p className="text-gray-600 leading-relaxed" style={{ fontSize: '10.5px' }}>
              {personal.summary}
            </p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div className="border-l-4 border-indigo-600 pl-4">
            <h2 className="uppercase tracking-widest text-indigo-600 font-bold mb-2"
              style={{ fontSize: '11px', borderBottom: '1px solid #c7d2fe', paddingBottom: '4px' }}>
              Experience
            </h2>
            <div className="space-y-3">
              {experience.map((exp) => (
                <div key={exp.id} className="border-l-2 border-violet-300 pl-3">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-semibold text-gray-900" style={{ fontSize: '11px' }}>{exp.role}</h3>
                    <span className="text-gray-400 flex-shrink-0 ml-2" style={{ fontSize: '9px' }}>
                      {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </span>
                  </div>
                  <p className="text-indigo-600" style={{ fontSize: '10px' }}>{exp.company}</p>
                  {exp.description && (
                    <p className="text-gray-500 mt-0.5" style={{ fontSize: '10px' }}>{exp.description}</p>
                  )}
                  {exp.bullets?.length > 0 && (
                    <ul className="mt-1 space-y-0.5">
                      {exp.bullets.map((b, i) => (
                        <li key={i} className="text-gray-600 flex gap-1.5" style={{ fontSize: '10px' }}>
                          <span className="text-violet-400 mt-0.5">▸</span><span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills as colorful pills in 3 columns */}
        {skills.technical.length > 0 && (
          <div className="border-l-4 border-indigo-600 pl-4">
            <h2 className="uppercase tracking-widest text-indigo-600 font-bold mb-2"
              style={{ fontSize: '11px', borderBottom: '1px solid #c7d2fe', paddingBottom: '4px' }}>
              Skills
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {[...skills.technical, ...skills.tools].map((skill, i) => (
                <span key={i}
                  className="bg-indigo-50 text-indigo-700 font-medium rounded-full"
                  style={{ fontSize: '9px', padding: '2px 8px' }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="border-l-4 border-indigo-600 pl-4">
            <h2 className="uppercase tracking-widest text-indigo-600 font-bold mb-2"
              style={{ fontSize: '11px', borderBottom: '1px solid #c7d2fe', paddingBottom: '4px' }}>
              Education
            </h2>
            {education.map((edu) => (
              <div key={edu.id} className="mb-1.5">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-semibold text-gray-900" style={{ fontSize: '11px' }}>
                    {edu.degree} in {edu.field}
                  </h3>
                  <span className="text-gray-400" style={{ fontSize: '9px' }}>{edu.startYear} — {edu.endYear}</span>
                </div>
                <p className="text-gray-500" style={{ fontSize: '10px' }}>
                  {edu.institution}{edu.gpa ? ` | GPA: ${edu.gpa}` : ''}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div className="border-l-4 border-indigo-600 pl-4">
            <h2 className="uppercase tracking-widest text-indigo-600 font-bold mb-2"
              style={{ fontSize: '11px', borderBottom: '1px solid #c7d2fe', paddingBottom: '4px' }}>
              Projects
            </h2>
            <div className="space-y-2">
              {projects.map((proj) => (
                <div key={proj.id} className="bg-indigo-50 rounded-lg p-3">
                  <h3 className="font-bold text-indigo-800" style={{ fontSize: '11px' }}>{proj.name}</h3>
                  <p className="text-gray-600 mt-0.5" style={{ fontSize: '10px' }}>{proj.description}</p>
                  <p className="text-indigo-500 mt-0.5" style={{ fontSize: '9px' }}>
                    {proj.techStack?.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications & Achievements */}
        <div className="grid grid-cols-2 gap-4">
          {certifications.length > 0 && (
            <div className="border-l-4 border-indigo-600 pl-4">
              <h2 className="uppercase tracking-widest text-indigo-600 font-bold mb-1.5"
                style={{ fontSize: '11px', borderBottom: '1px solid #c7d2fe', paddingBottom: '4px' }}>
                Certifications
              </h2>
              {certifications.map((c) => (
                <div key={c.id} className="mb-1">
                  <p className="font-semibold text-gray-900" style={{ fontSize: '10px' }}>{c.name}</p>
                  <p className="text-gray-500" style={{ fontSize: '9px' }}>{c.issuer}</p>
                </div>
              ))}
            </div>
          )}
          {achievements.length > 0 && (
            <div className="border-l-4 border-indigo-600 pl-4">
              <h2 className="uppercase tracking-widest text-indigo-600 font-bold mb-1.5"
                style={{ fontSize: '11px', borderBottom: '1px solid #c7d2fe', paddingBottom: '4px' }}>
                Achievements
              </h2>
              <ul className="space-y-0.5">
                {achievements.map((a, i) => (
                  <li key={i} className="text-gray-600 flex gap-1.5" style={{ fontSize: '10px' }}>
                    <span className="text-indigo-400">★</span><span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
