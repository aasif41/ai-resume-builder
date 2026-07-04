import React from 'react';
import { Mail, Phone, MapPin, Briefcase as Linkedin, Code2 as Github, Globe, ExternalLink } from 'lucide-react';
import { formatDate } from '../../utils/formatters';

export default function ModernTemplate({ data }) {
  const { personal, education, experience, skills, projects, certifications, achievements } = data;

  return (
    <div className="w-full bg-white text-gray-800 font-sans" style={{ fontSize: '11px', lineHeight: '1.5' }}>
      <div className="flex min-h-[1056px]">
        {/* Sidebar */}
        <div className="w-[35%] bg-gradient-to-b from-indigo-950 to-indigo-900 text-white p-6">
          <h1 className="text-xl font-bold mb-0.5">{personal.fullName}</h1>
          <p className="text-indigo-300 text-xs mb-5">{personal.title}</p>

          {/* Contact */}
          <div className="mb-5">
            <h3 className="text-[9px] uppercase tracking-[2px] text-indigo-400 font-semibold mb-2">Contact</h3>
            <div className="space-y-1.5 text-[10px]">
              {personal.email && (
                <div className="flex items-center gap-2 text-indigo-200">
                  <Mail className="w-3 h-3 flex-shrink-0" /> <span className="break-all">{personal.email}</span>
                </div>
              )}
              {personal.phone && (
                <div className="flex items-center gap-2 text-indigo-200">
                  <Phone className="w-3 h-3 flex-shrink-0" /> {personal.phone}
                </div>
              )}
              {personal.location && (
                <div className="flex items-center gap-2 text-indigo-200">
                  <MapPin className="w-3 h-3 flex-shrink-0" /> {personal.location}
                </div>
              )}
              {personal.linkedin && (
                <div className="flex items-center gap-2 text-indigo-200">
                  <Linkedin className="w-3 h-3 flex-shrink-0" /> LinkedIn
                </div>
              )}
              {personal.github && (
                <div className="flex items-center gap-2 text-indigo-200">
                  <Github className="w-3 h-3 flex-shrink-0" /> GitHub
                </div>
              )}
              {personal.website && (
                <div className="flex items-center gap-2 text-indigo-200">
                  <Globe className="w-3 h-3 flex-shrink-0" /> Website
                </div>
              )}
            </div>
          </div>

          {/* Skills */}
          {skills.technical.length > 0 && (
            <div className="mb-5">
              <h3 className="text-[9px] uppercase tracking-[2px] text-indigo-400 font-semibold mb-2">Technical Skills</h3>
              <div className="space-y-1.5">
                {skills.technical.map((skill, i) => (
                  <div key={i} className="flex items-center gap-2 text-[10px]">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                    <span className="text-indigo-100">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tools */}
          {skills.tools.length > 0 && (
            <div className="mb-5">
              <h3 className="text-[9px] uppercase tracking-[2px] text-indigo-400 font-semibold mb-2">Tools</h3>
              <div className="flex flex-wrap gap-1">
                {skills.tools.map((tool, i) => (
                  <span key={i} className="text-[9px] px-2 py-0.5 bg-indigo-800/50 text-indigo-200 rounded-full">{tool}</span>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {skills.languages.length > 0 && (
            <div className="mb-5">
              <h3 className="text-[9px] uppercase tracking-[2px] text-indigo-400 font-semibold mb-2">Languages</h3>
              <div className="space-y-1">
                {skills.languages.map((lang, i) => (
                  <p key={i} className="text-[10px] text-indigo-200">{lang}</p>
                ))}
              </div>
            </div>
          )}

          {/* Soft Skills */}
          {skills.soft.length > 0 && (
            <div>
              <h3 className="text-[9px] uppercase tracking-[2px] text-indigo-400 font-semibold mb-2">Soft Skills</h3>
              <div className="flex flex-wrap gap-1">
                {skills.soft.map((s, i) => (
                  <span key={i} className="text-[9px] px-2 py-0.5 bg-indigo-800/50 text-indigo-200 rounded-full">{s}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="w-[65%] p-6">
          {/* Summary */}
          {personal.summary && (
            <div className="mb-5">
              <h2 className="text-xs uppercase tracking-[2px] text-indigo-600 font-bold mb-1.5">Summary</h2>
              <div className="w-full h-px bg-gray-200 mb-2" />
              <p className="text-[10.5px] text-gray-600 leading-relaxed">{personal.summary}</p>
            </div>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <div className="mb-5">
              <h2 className="text-xs uppercase tracking-[2px] text-indigo-600 font-bold mb-1.5">Experience</h2>
              <div className="w-full h-px bg-gray-200 mb-2" />
              <div className="space-y-3">
                {experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-semibold text-[11px] text-gray-900">{exp.role}</h3>
                      <span className="text-[9px] text-gray-400 flex-shrink-0 ml-2">
                        {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </span>
                    </div>
                    <p className="text-[10px] text-indigo-600 mb-1">{exp.company}</p>
                    {exp.description && <p className="text-[10px] text-gray-500 mb-1">{exp.description}</p>}
                    {exp.bullets?.length > 0 && (
                      <ul className="space-y-0.5">
                        {exp.bullets.map((b, i) => (
                          <li key={i} className="text-[10px] text-gray-600 flex gap-1.5">
                            <span className="text-indigo-400 mt-0.5">•</span>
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
            <div className="mb-5">
              <h2 className="text-xs uppercase tracking-[2px] text-indigo-600 font-bold mb-1.5">Education</h2>
              <div className="w-full h-px bg-gray-200 mb-2" />
              <div className="space-y-2">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-semibold text-[11px] text-gray-900">{edu.degree} in {edu.field}</h3>
                      <span className="text-[9px] text-gray-400 flex-shrink-0 ml-2">{edu.startYear} — {edu.endYear}</span>
                    </div>
                    <p className="text-[10px] text-gray-500">{edu.institution}{edu.gpa ? ` | GPA: ${edu.gpa}` : ''}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div className="mb-5">
              <h2 className="text-xs uppercase tracking-[2px] text-indigo-600 font-bold mb-1.5">Projects</h2>
              <div className="w-full h-px bg-gray-200 mb-2" />
              <div className="space-y-3">
                {projects.map((proj) => (
                  <div key={proj.id}>
                    <h3 className="font-semibold text-[11px] text-gray-900">{proj.name}</h3>
                    <p className="text-[10px] text-gray-600 mb-1">{proj.description}</p>
                    <p className="text-[9px] text-indigo-500 mb-1">Tech: {proj.techStack?.join(', ')}</p>
                    {proj.highlights?.length > 0 && (
                      <ul className="space-y-0.5">
                        {proj.highlights.map((h, i) => (
                          <li key={i} className="text-[10px] text-gray-600 flex gap-1.5">
                            <span className="text-indigo-400 mt-0.5">•</span>
                            <span>{h}</span>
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
            <div className="mb-5">
              <h2 className="text-xs uppercase tracking-[2px] text-indigo-600 font-bold mb-1.5">Certifications</h2>
              <div className="w-full h-px bg-gray-200 mb-2" />
              {certifications.map((cert) => (
                <div key={cert.id} className="mb-1">
                  <p className="font-semibold text-[10.5px] text-gray-900">{cert.name}</p>
                  <p className="text-[9px] text-gray-500">{cert.issuer} | {formatDate(cert.date)}</p>
                </div>
              ))}
            </div>
          )}

          {/* Achievements */}
          {achievements.length > 0 && (
            <div>
              <h2 className="text-xs uppercase tracking-[2px] text-indigo-600 font-bold mb-1.5">Achievements</h2>
              <div className="w-full h-px bg-gray-200 mb-2" />
              <ul className="space-y-0.5">
                {achievements.map((a, i) => (
                  <li key={i} className="text-[10px] text-gray-600 flex gap-1.5">
                    <span className="text-indigo-400 mt-0.5">•</span>
                    <span>{a}</span>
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
