import React from 'react';
import { formatDate } from '../../utils/formatters';

export default function TechTemplate({ data }) {
  const { personal, education, experience, skills, projects, certifications, achievements } = data;

  return (
    <div className="w-full bg-white text-gray-800" style={{ fontSize: '11px', lineHeight: '1.5', fontFamily: '"JetBrains Mono", "Fira Code", monospace' }}>
      <div className="flex min-h-[1056px]">
        {/* Sidebar — code editor theme */}
        <div className="w-[32%] text-white p-6" style={{ background: '#1e1e2e' }}>
          <h1 className="font-bold mb-0.5" style={{ fontSize: '18px', color: '#cdd6f4' }}>
            {personal.fullName}
          </h1>
          <p className="mb-1" style={{ fontSize: '12px', color: '#89b4fa' }}>
            $ {personal.title}
          </p>
          {/* Fake terminal line */}
          <p className="mb-4" style={{ fontSize: '10px', color: '#a6e3a1' }}>
            const role = '{personal.title}';
          </p>

          {/* Contact as code comments */}
          <div className="space-y-1 mb-5" style={{ fontSize: '10px', color: '#6c7086' }}>
            {personal.email && <p>// {personal.email}</p>}
            {personal.phone && <p>// {personal.phone}</p>}
            {personal.location && <p>// {personal.location}</p>}
            {personal.linkedin && <p>// linkedin.com/in/...</p>}
            {personal.github && <p>// github.com/...</p>}
            {personal.website && <p>// {personal.website.replace('https://', '')}</p>}
          </div>

          {/* Skills as code */}
          {skills.technical.length > 0 && (
            <div className="rounded p-3 mb-4" style={{ background: '#181825', fontSize: '9px' }}>
              <p className="mb-1.5" style={{ color: '#6c7086' }}>// Technical Skills</p>
              <p>
                <span style={{ color: '#cba6f7' }}>const</span>{' '}
                <span style={{ color: '#89b4fa' }}>technical</span> ={' '}
                <span style={{ color: '#a6e3a1' }}>[</span>
              </p>
              {skills.technical.map((s, i) => (
                <p key={i} className="pl-3">
                  <span style={{ color: '#a6e3a1' }}>'{s}'</span>
                  {i < skills.technical.length - 1 ? ',' : ''}
                </p>
              ))}
              <p><span style={{ color: '#a6e3a1' }}>]</span>;</p>
            </div>
          )}

          {skills.tools.length > 0 && (
            <div className="rounded p-3 mb-4" style={{ background: '#181825', fontSize: '9px' }}>
              <p className="mb-1.5" style={{ color: '#6c7086' }}>// Tools & Platforms</p>
              <p>
                <span style={{ color: '#cba6f7' }}>const</span>{' '}
                <span style={{ color: '#89b4fa' }}>tools</span> ={' '}
                <span style={{ color: '#a6e3a1' }}>[</span>
              </p>
              {skills.tools.map((s, i) => (
                <p key={i} className="pl-3">
                  <span style={{ color: '#a6e3a1' }}>'{s}'</span>
                  {i < skills.tools.length - 1 ? ',' : ''}
                </p>
              ))}
              <p><span style={{ color: '#a6e3a1' }}>]</span>;</p>
            </div>
          )}

          {/* Languages */}
          {skills.languages.length > 0 && (
            <div className="mb-4">
              <p className="mb-1.5" style={{ fontSize: '9px', color: '#6c7086' }}>// Languages</p>
              {skills.languages.map((l, i) => (
                <p key={i} style={{ fontSize: '9px', color: '#cdd6f4' }}>→ {l}</p>
              ))}
            </div>
          )}

          {/* Soft Skills */}
          {skills.soft.length > 0 && (
            <div>
              <p className="mb-1.5" style={{ fontSize: '9px', color: '#6c7086' }}>// Soft Skills</p>
              {skills.soft.map((s, i) => (
                <p key={i} style={{ fontSize: '9px', color: '#cdd6f4' }}>• {s}</p>
              ))}
            </div>
          )}
        </div>

        {/* Main Area */}
        <div className="w-[68%] p-6 bg-white" style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}>
          {/* Summary */}
          {personal.summary && (
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-1 h-4 rounded-full" style={{ background: '#89b4fa' }} />
                <h2 className="font-bold text-gray-900" style={{ fontSize: '12px' }}>
                  <span className="text-gray-400" style={{ fontFamily: 'monospace' }}>// </span>
                  Summary
                </h2>
              </div>
              <div className="w-full h-px bg-gray-200 mb-2" />
              <p className="text-gray-600 leading-relaxed" style={{ fontSize: '10.5px' }}>
                {personal.summary}
              </p>
            </div>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-1 h-4 rounded-full" style={{ background: '#89b4fa' }} />
                <h2 className="font-bold text-gray-900" style={{ fontSize: '12px' }}>
                  <span className="text-gray-400" style={{ fontFamily: 'monospace' }}>// </span>
                  Experience
                </h2>
              </div>
              <div className="w-full h-px bg-gray-200 mb-2" />
              <div className="space-y-3">
                {experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-semibold text-gray-900" style={{ fontSize: '11px' }}>{exp.role}</h3>
                      <span className="text-gray-400 flex-shrink-0 ml-2"
                        style={{ fontSize: '9px', fontFamily: 'monospace' }}>
                        {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </span>
                    </div>
                    <p style={{ fontSize: '10px', color: '#2563eb', fontFamily: 'monospace' }}>{exp.company}</p>
                    {exp.description && (
                      <p className="text-gray-500 mt-0.5" style={{ fontSize: '10px' }}>{exp.description}</p>
                    )}
                    {exp.bullets?.length > 0 && (
                      <ul className="mt-1 space-y-0.5">
                        {exp.bullets.map((b, i) => (
                          <li key={i} className="text-gray-600 flex gap-1.5" style={{ fontSize: '10px' }}>
                            <span style={{ color: '#60a5fa' }}>→</span><span>{b}</span>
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
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-1 h-4 rounded-full" style={{ background: '#89b4fa' }} />
                <h2 className="font-bold text-gray-900" style={{ fontSize: '12px' }}>
                  <span className="text-gray-400" style={{ fontFamily: 'monospace' }}>// </span>
                  Projects
                </h2>
              </div>
              <div className="w-full h-px bg-gray-200 mb-2" />
              <div className="space-y-2.5">
                {projects.map((proj) => (
                  <div key={proj.id} className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                    <h3 className="font-bold" style={{ fontSize: '11px', color: '#4338ca', fontFamily: 'monospace' }}>
                      {proj.name}
                    </h3>
                    <p className="text-gray-600 mt-0.5" style={{ fontSize: '10px' }}>{proj.description}</p>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {proj.techStack?.map((t, i) => (
                        <span key={i}
                          className="bg-gray-100 rounded px-1.5 py-0.5"
                          style={{ fontSize: '9px', fontFamily: 'monospace', color: '#4b5563' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-3 mt-1">
                      {proj.liveUrl && (
                        <span className="text-blue-600" style={{ fontSize: '9px', fontFamily: 'monospace' }}>
                          ↗ Live
                        </span>
                      )}
                      {proj.repoUrl && (
                        <span className="text-blue-600" style={{ fontSize: '9px', fontFamily: 'monospace' }}>
                          ↗ Repo
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {education.length > 0 && (
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-1 h-4 rounded-full" style={{ background: '#89b4fa' }} />
                <h2 className="font-bold text-gray-900" style={{ fontSize: '12px' }}>
                  <span className="text-gray-400" style={{ fontFamily: 'monospace' }}>// </span>
                  Education
                </h2>
              </div>
              <div className="w-full h-px bg-gray-200 mb-2" />
              {education.map((edu) => (
                <div key={edu.id} className="mb-1.5">
                  <h3 className="font-semibold text-gray-900" style={{ fontSize: '11px' }}>
                    {edu.degree} in {edu.field}
                  </h3>
                  <p className="text-gray-500" style={{ fontSize: '10px' }}>
                    {edu.institution} • {edu.startYear}–{edu.endYear}
                    {edu.gpa ? ` • GPA: ${edu.gpa}` : ''}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-1 h-4 rounded-full" style={{ background: '#89b4fa' }} />
                <h2 className="font-bold text-gray-900" style={{ fontSize: '12px' }}>
                  <span className="text-gray-400" style={{ fontFamily: 'monospace' }}>// </span>
                  Certifications
                </h2>
              </div>
              <div className="w-full h-px bg-gray-200 mb-2" />
              {certifications.map((c) => (
                <div key={c.id} className="mb-1">
                  <p className="font-semibold text-gray-900" style={{ fontSize: '10px' }}>{c.name}</p>
                  <p className="text-gray-500" style={{ fontSize: '9px' }}>{c.issuer} | {formatDate(c.date)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
