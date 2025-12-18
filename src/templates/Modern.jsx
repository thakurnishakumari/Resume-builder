import '../styles/Templates.css';
import { Mail, Phone, MapPin, Linkedin, Globe, Github } from 'lucide-react';

export default function ModernTemplate({ data, variant = 'modern' }) {
    const { personalInfo, education, experience, skills, projects, languages } = data;

    // Variant color overrides could be inline styles
    const sidebarStyle = variant === 'timeline' ? { backgroundColor: '#0d9488' } : {};

    return (
        <div className="resume-page t-modern">
            <div className="t-modern-sidebar" style={sidebarStyle}>

                {/* Photo would go here if we had one */}

                <div className="t-modern-section">
                    <h2 className="section-title">Contact</h2>
                    {personalInfo.email && <div className="t-contact-item"><Mail size={14} /> {personalInfo.email}</div>}
                    {personalInfo.phone && <div className="t-contact-item"><Phone size={14} /> {personalInfo.phone}</div>}
                    {personalInfo.address && <div className="t-contact-item"><MapPin size={14} /> {personalInfo.address}</div>}
                    {personalInfo.linkedin && <div className="t-contact-item"><Linkedin size={14} /> {personalInfo.linkedin}</div>}
                    {personalInfo.website && <div className="t-contact-item"><Globe size={14} /> {personalInfo.website}</div>}
                    {personalInfo.github && <div className="t-contact-item"><Github size={14} /> {personalInfo.github}</div>}
                </div>

                <div className="t-modern-section">
                    <h2 className="section-title">Skills</h2>
                    <div className="skills-list">
                        {skills.map(skill => (
                            <span key={skill.id} className="t-tag">{skill.name}</span>
                        ))}
                    </div>
                </div>

                <div className="t-modern-section">
                    <h2 className="section-title">Education</h2>
                    {education.map(edu => (
                        <div key={edu.id} className="t-item-mb-4">
                            <div className="t-bold">{edu.degree}</div>
                            <div className="t-muted text-white/70">{edu.institution}</div>
                            <div className="t-muted text-white/60 text-xs">{edu.startDate} - {edu.endDate}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="t-modern-main">
                <header className="mb-8">
                    <h1 className="name">{personalInfo.fullName}</h1>
                    <p className="job-title">{personalInfo.jobTitle}</p>
                    <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">{personalInfo.summary}</p>
                </header>

                <section className="t-modern-section">
                    <h2 className="section-title">Experience</h2>
                    {experience.length > 0 ? experience.map(exp => (
                        <div key={exp.id} className="t-modern-item">
                            <div className="t-item-header">
                                <h3 className="text-lg font-bold">{exp.position}</h3>
                                <span className="text-sm font-semibold text-slate-500">{exp.startDate} - {exp.endDate || 'Present'}</span>
                            </div>
                            <div className="text-blue-600 font-medium mb-2">{exp.company}</div>
                            <p className="text-sm text-slate-600 whitespace-pre-line">{exp.description}</p>
                        </div>
                    )) : <p className="text-slate-400 italic">No experience added.</p>}
                </section>

                <section className="t-modern-section">
                    <h2 className="section-title">Projects</h2>
                    {projects.length > 0 ? projects.map(proj => (
                        <div key={proj.id} className="t-modern-item">
                            <div className="t-item-header">
                                <h3 className="text-lg font-bold">{proj.name}</h3>
                                {proj.link && <a href={proj.link} className="text-blue-500 text-sm hover:underline">{proj.link}</a>}
                            </div>
                            <div className="text-sm text-slate-500 mb-1 italic">{proj.technologies}</div>
                            <p className="text-sm text-slate-600 whitespace-pre-line">{proj.description}</p>
                        </div>
                    )) : <p className="text-slate-400 italic">No projects added.</p>}
                </section>

            </div>
        </div>
    );
}
