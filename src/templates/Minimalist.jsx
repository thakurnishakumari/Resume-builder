import '../styles/Templates.css';

export default function MinimalistTemplate({ data }) {
    const { personalInfo, education, experience, skills, projects } = data;

    return (
        <div className="resume-page t-minimal">
            <header className="t-minimal-header">
                <h1 className="name">{personalInfo.fullName}</h1>
                <p className="job-title">{personalInfo.jobTitle}</p>
                <div className="contact-info">
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {personalInfo.phone && <span>{personalInfo.phone}</span>}
                    {personalInfo.address && <span>{personalInfo.address}</span>}
                    {personalInfo.website && <span>{personalInfo.website}</span>}
                    {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
                </div>
            </header>

            {personalInfo.summary && (
                <section className="mb-12">
                    <p className="leading-relaxed text-slate-600">{personalInfo.summary}</p>
                </section>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="col-span-2">
                    <section className="mb-10">
                        <h2 className="section-title">Experience</h2>
                        {experience.map(exp => (
                            <div key={exp.id} className="t-minimal-item">
                                <div className="flex justify-between items-baseline mb-2">
                                    <h3 className="font-bold text-lg text-slate-800">{exp.position}</h3>
                                    <span className="text-xs text-slate-400 font-mono">{exp.startDate} - {exp.endDate}</span>
                                </div>
                                <div className="text-sm font-semibold text-slate-500 mb-2 uppercase tracking-wide">{exp.company}</div>
                                <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{exp.description}</p>
                            </div>
                        ))}
                    </section>

                    <section>
                        <h2 className="section-title">Projects</h2>
                        {projects.map(proj => (
                            <div key={proj.id} className="mb-6">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-slate-800">{proj.name}</h3>
                                </div>
                                <p className="text-xs text-slate-400 mb-2 font-mono">{proj.technologies}</p>
                                <p className="text-sm text-slate-600 leading-relaxed">{proj.description}</p>
                            </div>
                        ))}
                    </section>
                </div>

                <div className="col-span-1">
                    <section className="mb-10">
                        <h2 className="section-title">Education</h2>
                        {education.map(edu => (
                            <div key={edu.id} className="mb-6">
                                <div className="font-bold text-slate-800">{edu.degree}</div>
                                <div className="text-sm text-slate-500 mb-1">{edu.institution}</div>
                                <div className="text-xs text-slate-400">{edu.startDate} - {edu.endDate}</div>
                            </div>
                        ))}
                    </section>

                    <section>
                        <h2 className="section-title">Skills</h2>
                        <div className="space-y-2">
                            {skills.map(skill => (
                                <div key={skill.id} className="text-sm text-slate-600">
                                    {skill.name}
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
