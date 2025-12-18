import '../styles/Templates.css';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';

export default function ProfessionalTemplate({ data, variant = 'professional' }) {
    const { personalInfo, education, experience, skills, projects } = data;

    // Style overrides based on variant
    const headerStyle = variant === 'elegant' ? { borderBottomColor: '#7c3aed' } : {};
    const nameStyle = variant === 'elegant' ? { color: '#7c3aed' } : { color: '#0f172a' };
    const sectionTitleStyle = variant === 'elegant' ? { color: '#7c3aed' } : {};

    return (
        <div className="resume-page t-professional">
            <header className="t-professional-header" style={headerStyle}>
                <h1 className="name" style={nameStyle}>{personalInfo.fullName}</h1>
                <p className="text-xl text-slate-500 mb-4">{personalInfo.jobTitle}</p>
                <div className="contact-info">
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {personalInfo.phone && <span>• {personalInfo.phone}</span>}
                    {personalInfo.address && <span>• {personalInfo.address}</span>}
                    {personalInfo.linkedin && <span>• {personalInfo.linkedin}</span>}
                </div>
            </header>

            {personalInfo.summary && (
                <section className="mb-8">
                    <h2 className="section-title" style={sectionTitleStyle}>Professional Summary</h2>
                    <p className="text-sm leading-relaxed">{personalInfo.summary}</p>
                </section>
            )}

            <div className="t-professional-grid">
                <main>
                    <section>
                        <h2 className="section-title" style={sectionTitleStyle}>Experience</h2>
                        {experience.map(exp => (
                            <div key={exp.id} className="mb-6">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-lg">{exp.position}</h3>
                                    <span className="text-sm text-slate-500">{exp.startDate} - {exp.endDate || 'Present'}</span>
                                </div>
                                <div className="font-semibold text-slate-700 mb-2">{exp.company}</div>
                                <p className="text-sm text-slate-600 whitespace-pre-line leading-relaxed">{exp.description}</p>
                            </div>
                        ))}
                    </section>

                    <section>
                        <h2 className="section-title" style={sectionTitleStyle}>Projects</h2>
                        {projects.map(proj => (
                            <div key={proj.id} className="mb-4">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold">{proj.name}</h3>
                                </div>
                                <p className="text-xs text-slate-500 mb-1">{proj.technologies}</p>
                                <p className="text-sm leading-relaxed">{proj.description}</p>
                            </div>
                        ))}
                    </section>
                </main>

                <aside>
                    <section>
                        <h2 className="section-title" style={sectionTitleStyle}>Education</h2>
                        {education.map(edu => (
                            <div key={edu.id} className="mb-4">
                                <div className="font-bold">{edu.institution}</div>
                                <div className="text-sm text-slate-600">{edu.degree}</div>
                                <div className="text-sm text-slate-500">{edu.startDate} - {edu.endDate}</div>
                            </div>
                        ))}
                    </section>

                    <section>
                        <h2 className="section-title" style={sectionTitleStyle}>Skills</h2>
                        <div className="flex flex-wrap gap-2">
                            {skills.map(skill => (
                                <span key={skill.id} className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-semibold">
                                    {skill.name}
                                </span>
                            ))}
                        </div>
                    </section>
                </aside>
            </div>
        </div>
    );
}
