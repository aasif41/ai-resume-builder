import React from 'react';
import { formatDate } from '../../utils/formatters';

export default function ExecutiveTemplate({ data }) {
  const { personal, education, experience, skills, projects, certifications, achievements } = data;

  const sectionHeading = (text) => (
    <div className="mb-3">
      <h2 className="uppercase text-gray-400 font-medium mb-1"
        style={{ fontSize: '9px', letterSpacing: '3px' }}>{text}</h2>
      <div className="w-full h-px bg-gray-200" />
    </div>
  );

  return (
    <div className="w-full bg-white text-gray-800 font-sans" style={{ fontSize: '11px', lineHeight: '1.5' }}>
      <div className="flex min-h-[1056px]">
        {/* Sidebar */}
        <div className="w-[28%] bg-gray-900 text-white p-8 flex flex-col">
          <div>
            <h1 className="font-bold leading-tight" style={{ fontSize: '22px' }}>
              {personal.fullName}
            </h1>
            <p className="text-indigo-300 font-medium mt-2" style={{ fontSize: '12px' }}>
              {personal.title}
            </p>
            {/* Gold separator */}
            <div className="my-4" style={{ width: '40px', height: '2px', background: '#f59e0b' }} />
          </div>

          {/* Contact */}
          <div className="space-y-2 mb-6">
            {personal.email && (
              <p className="text-white/70" style={{ fontSize: '10px' }}>✦ {personal.email}</p>
            )}
            {personal.phone && (
              <p className="text-white/70" style={{ fontSize: '10px' }}>✦ {personal.phone}</p>
            )}
            {personal.location && (
              <p className="text-white/70" style={{ fontSize: '10px' }}>✦ {personal.location}</p>
            )}
            {personal.linkedin && (
              <p className="text-white/70" style={{ fontSize: '10px' }}>✦ LinkedIn</p>
            )}
            {personal.github && (
              <p className="text-white/70" style={{ fontSize: '10px' }}>✦ GitHub</p>
            )}
          </div>

          {/* Skills with bars */}
          {skills.technical.length > 0 && (
            <div className="mb-6">
              <h3 className="uppercase text-white/50 font-medium mb-3"
                style={{ fontSize: '9px', letterSpacing: '2px' }}>Core Skills</h3>
              <div className="space-y-2.5">
                {skills.technical.map((skill, i) => (
                  <div key={i}>
                    <p className="text-white/80 mb-1" style={{ fontSize: '10px' }}>{skill}</p>
                    <div className="w-full h-1 bg-white/10 rounded-full">
                      <div className="h-full rounded-full"
                        style={{
                          width: `${90 - i * 5}%`,
                          background: '#f59e0b',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Soft Skills */}
          {skills.soft.length > 0 && (
            <div className="mb-6">
              <h3 className="uppercase text-white/50 font-medium mb-2"
                style={{ fontSize: '9px', letterSpacing: '2px' }}>Strengths</h3>
              <div className="space-y-1">
                {skills.soft.map((s, i) => (
                  <p key={i} className="text-white/70" style={{ fontSize: '10px' }}>• {s}</p>
                ))}
              </div>
            </div>
          )}

          {/* Quote/Tagline */}
          <div className="mt-auto">
            <p className="italic text-white/40" style={{ fontSize: '9px', lineHeight: 1.6 }}>
              "Excellence is not a destination but a continuous journey of growth and impact."
            </p>
          </div>
        </div>

        {/* Main Area */}
        <div className="w-[72%] p-8">
          {/* Summary */}
          {personal.summary && (
            <div className="mb-5">
              {sectionHeading('PROFESSIONAL SUMMARY')}
              <p className="text-gray-700 leading-relaxed" style={{ fontSize: '10.5px' }}>
                {personal.summary}
              </p>
            </div>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <div className="mb-5">
              {sectionHeading('PROFESSIONAL EXPERIENCE')}
              <div className="space-y-3.5">
                {experience.map((exp, idx) => (
                  <div key={exp.id} className={idx === 0 ? 'border-l-2 border-amber-400 pl-3' : 'pl-3'}>
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-gray-900" style={{ fontSize: '13px' }}>{exp.company}</h3>
                      <span className="text-gray-400 flex-shrink-0 ml-2" style={{ fontSize: '9px' }}>
                        {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </span>
                    </div>
                    <p className="font-semibold mt-0.5" style={{ fontSize: '11px', color: '#d97706' }}>{exp.role}</p>
                    {exp.description && (
                      <p className="text-gray-500 mt-1" style={{ fontSize: '10px' }}>{exp.description}</p>
                    )}
                    {exp.bullets?.length > 0 && (
                      <ul className="mt-1 space-y-0.5">
                        {exp.bullets.map((b, i) => (
                          <li key={i} className="text-gray-600 flex gap-1.5" style={{ fontSize: '10px' }}>
                            <span className="text-amber-500 mt-0.5">▸</span><span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div className="mb-5">
              {sectionHeading('KEY PROJECTS')}
              <div className="space-y-2.5">
                {projects.map((proj) => (
                  <div key={proj.id}>
                    <h3 className="font-bold text-gray-900" style={{ fontSize: '11px' }}>{proj.name}</h3>
                    <p className="text-gray-600 mt-0.5" style={{ fontSize: '10px' }}>{proj.description}</p>
                    <p className="text-amber-600 mt-0.5" style={{ fontSize: '9px' }}>
                      {proj.techStack?.join(' | ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education & Certifications in 2 columns */}
          <div className="grid grid-cols-2 gap-6">
            {education.length > 0 && (
              <div>
                {sectionHeading('EDUCATION')}
                {education.map((edu) => (
                  <div key={edu.id} className="mb-2">
                    <h3 className="font-semibold text-gray-900" style={{ fontSize: '11px' }}>
                      {edu.degree}
                    </h3>
                    <p className="text-gray-600" style={{ fontSize: '10px' }}>{edu.field}</p>
                    <p className="text-gray-500" style={{ fontSize: '9px' }}>
                      {edu.institution} | {edu.startYear}–{edu.endYear}
                    </p>
                    {edu.gpa && (
                      <p className="text-amber-600" style={{ fontSize: '9px' }}>GPA: {edu.gpa}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
            {certifications.length > 0 && (
              <div>
                {sectionHeading('CERTIFICATIONS')}
                {certifications.map((c) => (
                  <div key={c.id} className="mb-2">
                    <p className="font-semibold text-gray-900" style={{ fontSize: '10px' }}>{c.name}</p>
                    <p className="text-gray-500" style={{ fontSize: '9px' }}>{c.issuer} | {formatDate(c.date)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Achievements */}
          {achievements.length > 0 && (
            <div className="mt-4">
              {sectionHeading('ACHIEVEMENTS')}
              <ul className="space-y-0.5">
                {achievements.map((a, i) => (
                  <li key={i} className="text-gray-600 flex gap-1.5" style={{ fontSize: '10px' }}>
                    <span className="text-amber-500">✦</span><span>{a}</span>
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
