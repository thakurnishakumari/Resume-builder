import '../styles/Templates.css';

export default function ExecutiveTemplate({ data }) {
    const { personalInfo, education, experience, skills, projects } = data;

    return (
        <div className="resume-page t-executive">
            <header className="t-executive-header">
                <div>
                    <h1 className="name">{personalInfo.fullName}</h1>
                    <p className="job-title">{personalInfo.jobTitle}</p>
                </div>
                <div className="text-right text-sm opacity-90 leading-relaxed">
                    <div>{personalInfo.email}</div>
                    <div>{personalInfo.phone}</div>
                    <div>{personalInfo.address}</div>
                </div>
            </header>

            <div className="t-executive-body">
                <main>
                    {personalInfo.summary && (
                        <section className="mb-8">
                            <h2 className="section-title">Executive Summary</h2>
                            <p className="text-sm leading-relaxed text-slate-700">{personalInfo.summary}</p>
                        </section>
                    )}

                    <section className="mb-8">
                        <h2 className="section-title">Professional Experience</h2>
                        {experience.map(exp => (
                            <div key={exp.id} className="mb-6">
                                <div className="flex justify-between items-end mb-1 border-b border-slate-100 pb-1">
                                    <h3 className="font-bold text-lg text-[#1e3a8a]">{exp.position}</h3>
                                    <span className="text-sm font-semibold text-slate-500">{exp.startDate} - {exp.endDate}</span>
                                </div>
                                <div className="font-bold text-slate-700 mb-2">{exp.company}</div>
                                <ul className="t-list text-sm text-slate-700">
                                    {exp.description.split('\n').map((line, i) => line && <li key={i}>{line}</li>)}
                                </ul>
                            </div>
                        ))}
                    </section>

                    <section>
                        <h2 className="section-title">Key Projects</h2>
                        {projects.map(proj => (
                            <div key={proj.id} className="mb-4">
                                <h3 className="font-bold text-slate-800">{proj.name}</h3>
                                <div className="text-xs text-slate-500 mb-1">{proj.technologies}</div>
                                <p className="text-sm text-slate-700">{proj.description}</p>
                            </div>
                        ))}
                    </section>
                </main>

                <aside>
                    <div className="t-executive-sidebar">
                        <section className="mb-8">
                            <h2 className="section-title text-sm">Contact</h2>
                            <div className="text-sm space-y-2 text-slate-700">
                                <div className="break-all">{personalInfo.email}</div>
                                <div>{personalInfo.phone}</div>
                                <div>{personalInfo.linkedin}</div>
                                <div>{personalInfo.website}</div>
                            </div>
                        </section>

                        <section className="mb-8">
                            <h2 className="section-title text-sm">Education</h2>
                            {education.map(edu => (
                                <div key={edu.id} className="mb-4">
                                    <div className="font-bold text-slate-800 text-sm">{edu.degree}</div>
                                    <div className="text-xs text-slate-600">{edu.institution}</div>
                                    <div className="text-xs text-slate-500">{edu.startDate} - {edu.endDate}</div>
                                </div>
                            ))}
                        </section>

                        <section>
                            <h2 className="section-title text-sm">Core Competencies</h2>
                            <ul className="space-y-1">
                                {skills.map(skill => (
                                    <li key={skill.id} className="text-sm text-slate-700 border-b border-slate-200 pb-1 last:border-0">
                                        {skill.name}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </div>
                </aside>
            </div>
        </div>
    );
}
