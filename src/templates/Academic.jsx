import '../styles/Templates.css';

export default function AcademicTemplate({ data, variant = 'academic' }) {
    const { personalInfo, education, experience, skills, projects } = data;

    return (
        <div className="resume-page t-academic">
            <header className="t-academic-header">
                <h1 className="name">{personalInfo.fullName}</h1>
                <div className="text-sm mt-2">
                    {personalInfo.address} • {personalInfo.email} • {personalInfo.phone}
                    {personalInfo.website && ` • ${personalInfo.website}`}
                </div>
            </header>

            {personalInfo.summary && (
                <section>
                    <p className="mb-4">{personalInfo.summary}</p>
                </section>
            )}

            <section>
                <h2 className="section-title">Education</h2>
                {education.map(edu => (
                    <div key={edu.id} className="mb-2">
                        <div className="flex justify-between font-bold">
                            <span>{edu.institution}, {edu.address || ''}</span>
                            <span>{edu.startDate} - {edu.endDate}</span>
                        </div>
                        <div className="italic">{edu.degree}</div>
                        {edu.description && <div className="text-sm mt-1 ml-4">{edu.description}</div>}
                    </div>
                ))}
            </section>

            <section>
                <h2 className="section-title">Experience</h2>
                {experience.map(exp => (
                    <div key={exp.id} className="mb-4">
                        <div className="flex justify-between font-bold">
                            <span>{exp.company}</span>
                            <span>{exp.startDate} - {exp.endDate}</span>
                        </div>
                        <div className="italic mb-1">{exp.position}</div>
                        <ul className="t-list text-sm">
                            {exp.description.split('\n').map((line, i) => line && <li key={i}>{line}</li>)}
                        </ul>
                    </div>
                ))}
            </section>

            <section>
                <h2 className="section-title">Projects & Research</h2>
                {projects.map(proj => (
                    <div key={proj.id} className="mb-3">
                        <div className="font-bold">{proj.name}</div>
                        <div className="text-sm mb-1 italic">{proj.technologies}</div>
                        <p className="text-sm">{proj.description}</p>
                    </div>
                ))}
            </section>

            <section>
                <h2 className="section-title">Skills & Interests</h2>
                <div className="text-sm">
                    <span className="font-bold">Technical Skills:</span> {skills.map(s => s.name).join(', ')}
                </div>
            </section>
        </div>
    );
}
