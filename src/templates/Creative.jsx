import '../styles/Templates.css';

export default function CreativeTemplate({ data, variant = 'creative' }) {
    const { personalInfo, education, experience, skills, projects } = data;

    const bgHeader = variant === 'bold' ? '#ef4444' : '#ec4899';
    const textAccent = variant === 'bold' ? '#ef4444' : '#ec4899';

    return (
        <div className="resume-page t-creative">
            <header className="t-creative-header" style={{ backgroundColor: bgHeader }}>
                <h1 className="name">{personalInfo.fullName}</h1>
                <p className="job-title mt-2">{personalInfo.jobTitle}</p>
                <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium opacity-90">
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {personalInfo.phone && <span>{personalInfo.phone}</span>}
                    {personalInfo.website && <span>{personalInfo.website}</span>}
                </div>
            </header>

            <div className="t-creative-body">
                <div className="side-column">
                    <section className="mb-8">
                        <h2 className="section-title" style={{ color: textAccent }}>Profile</h2>
                        <p className="text-sm leading-relaxed text-slate-600">{personalInfo.summary}</p>
                    </section>

                    <section className="mb-8">
                        <h2 className="section-title" style={{ color: textAccent }}>Education</h2>
                        {education.map(edu => (
                            <div key={edu.id} className="mb-4">
                                <div className="font-bold text-slate-800">{edu.degree}</div>
                                <div className="text-sm text-slate-500">{edu.institution}</div>
                                <div className="text-xs text-slate-400 mt-1">{edu.startDate} - {edu.endDate}</div>
                            </div>
                        ))}
                    </section>

                    <section>
                        <h2 className="section-title" style={{ color: textAccent }}>Skills</h2>
                        <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                            {skills.map(skill => (
                                <li key={skill.id}>{skill.name}</li>
                            ))}
                        </ul>
                    </section>
                </div>

                <div className="main-column">
                    <section className="mb-10">
                        <h2 className="section-title" style={{ color: textAccent }}>Work Experience</h2>
                        {experience.map(exp => (
                            <div key={exp.id} className="mb-8 relative border-l-2 border-slate-100 pl-4">
                                <div className="absolute w-3 h-3 rounded-full -left-[7px] top-1.5" style={{ backgroundColor: textAccent }}></div>
                                <h3 className="font-bold text-lg text-slate-800">{exp.position}</h3>
                                <div className="text-sm font-semibold text-slate-500 mb-2">{exp.company} • {exp.startDate} - {exp.endDate}</div>
                                <p className="text-sm text-slate-600 whitespace-pre-line">{exp.description}</p>
                            </div>
                        ))}
                    </section>

                    <section>
                        <h2 className="section-title" style={{ color: textAccent }}>Projects</h2>
                        {projects.map(proj => (
                            <div key={proj.id} className="mb-6">
                                <h3 className="font-bold text-slate-800">{proj.name}</h3>
                                <div className="text-xs text-slate-500 mb-1 font-mono">{proj.technologies}</div>
                                <p className="text-sm text-slate-600">{proj.description}</p>
                            </div>
                        ))}
                    </section>
                </div>
            </div>
        </div>
    );
}
