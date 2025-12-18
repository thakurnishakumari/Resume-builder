import '../styles/Templates.css';

export default function CompactTemplate({ data }) {
    const { personalInfo, education, experience, skills, projects } = data;

    return (
        <div className="resume-page" style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '4px solid #f59e0b', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '800', margin: 0, color: '#1f2937' }}>{personalInfo.fullName}</h1>
                    <p style={{ fontSize: '1.25rem', color: '#f59e0b', margin: '0.2rem 0 0' }}>{personalInfo.jobTitle}</p>
                </div>
                <div style={{ textAlign: 'right', fontSize: '0.85rem', lineHeight: '1.4' }}>
                    <div>{personalInfo.email}</div>
                    <div>{personalInfo.phone}</div>
                    <div>{personalInfo.address}</div>
                    <div>{personalInfo.linkedin}</div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                <div style={{ borderRight: '1px solid #e5e7eb', paddingRight: '1rem' }}>
                    <section style={{ marginBottom: '2rem' }}>
                        <h3 style={{ textTransform: 'uppercase', fontSize: '0.9rem', fontWeight: 'bold', color: '#6b7280', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Education</h3>
                        {education.map(edu => (
                            <div key={edu.id} style={{ marginBottom: '1rem' }}>
                                <div style={{ fontWeight: 'bold', fontSize: '0.95rem' }}>{edu.institution}</div>
                                <div style={{ fontSize: '0.9rem' }}>{edu.degree}</div>
                                <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>{edu.startDate} - {edu.endDate}</div>
                            </div>
                        ))}
                    </section>

                    <section>
                        <h3 style={{ textTransform: 'uppercase', fontSize: '0.9rem', fontWeight: 'bold', color: '#6b7280', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Skills</h3>
                        {skills.map(skill => (
                            <div key={skill.id} style={{ marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                <span style={{ display: 'block', fontWeight: '600' }}>{skill.name}</span>
                                <div style={{ width: '100%', height: '4px', background: '#e5e7eb', borderRadius: '2px', marginTop: '2px' }}>
                                    <div style={{ width: skill.level === 'Expert' ? '100%' : skill.level === 'Intermediate' ? '70%' : '40%', height: '100%', background: '#f59e0b', borderRadius: '2px' }}></div>
                                </div>
                            </div>
                        ))}
                    </section>
                </div>

                <div>
                    <section style={{ marginBottom: '2rem' }}>
                        <h3 style={{ textTransform: 'uppercase', fontSize: '0.9rem', fontWeight: 'bold', color: '#6b7280', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Summary</h3>
                        <p style={{ fontSize: '0.95rem', lineHeight: '1.6', color: '#374151' }}>{personalInfo.summary}</p>
                    </section>

                    <section style={{ marginBottom: '2rem' }}>
                        <h3 style={{ textTransform: 'uppercase', fontSize: '0.9rem', fontWeight: 'bold', color: '#6b7280', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Work Experience</h3>
                        {experience.map(exp => (
                            <div key={exp.id} style={{ marginBottom: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.25rem' }}>
                                    <h4 style={{ fontSize: '1.1rem', fontWeight: 'bold', margin: 0 }}>{exp.position}</h4>
                                    <span style={{ fontSize: '0.85rem', color: '#6b7280' }}>{exp.startDate} - {exp.endDate}</span>
                                </div>
                                <div style={{ color: '#f59e0b', fontWeight: '500', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{exp.company}</div>
                                <p style={{ fontSize: '0.95rem', lineHeight: '1.5', color: '#374151', whiteSpace: 'pre-line' }}>{exp.description}</p>
                            </div>
                        ))}
                    </section>

                    <section>
                        <h3 style={{ textTransform: 'uppercase', fontSize: '0.9rem', fontWeight: 'bold', color: '#6b7280', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Key Projects</h3>
                        {projects.map(proj => (
                            <div key={proj.id} style={{ marginBottom: '1rem' }}>
                                <h4 style={{ fontSize: '1rem', fontWeight: 'bold', margin: 0 }}>{proj.name}</h4>
                                <div style={{ fontSize: '0.85rem', color: '#6b7280', fontStyle: 'italic', marginBottom: '0.25rem' }}>{proj.technologies}</div>
                                <p style={{ fontSize: '0.9rem', margin: 0 }}>{proj.description}</p>
                            </div>
                        ))}
                    </section>
                </div>
            </div>
        </div>
    );
}
