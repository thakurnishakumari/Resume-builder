import { useResume } from '../context/ResumeContext';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

export default function EditorForm({ activeTab }) {
    const { resumeData, updatePersonalInfo, addItem, removeItem, updateItem } = useResume();

    const renderPersonal = () => (
        <div className="form-section">
            <h3 className="form-title">Personal Details</h3>
            <div className="grid grid-cols-1 gap-4">
                <div className="input-group">
                    <label className="input-label">Full Name</label>
                    <input
                        type="text"
                        value={resumeData.personalInfo.fullName}
                        onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
                        placeholder="John Doe"
                    />
                </div>
                <div className="input-group">
                    <label className="input-label">Job Title</label>
                    <input
                        type="text"
                        value={resumeData.personalInfo.jobTitle}
                        onChange={(e) => updatePersonalInfo('jobTitle', e.target.value)}
                        placeholder="Software Engineer"
                    />
                </div>
                <div className="grid-2">
                    <div>
                        <label className="input-label">Email</label>
                        <input
                            type="email"
                            value={resumeData.personalInfo.email}
                            onChange={(e) => updatePersonalInfo('email', e.target.value)}
                            placeholder="john@example.com"
                        />
                    </div>
                    <div>
                        <label className="input-label">Phone</label>
                        <input
                            type="text"
                            value={resumeData.personalInfo.phone}
                            onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                            placeholder="+1 234 567 890"
                        />
                    </div>
                </div>
                <div className="input-group">
                    <label className="input-label">Address</label>
                    <input
                        type="text"
                        value={resumeData.personalInfo.address}
                        onChange={(e) => updatePersonalInfo('address', e.target.value)}
                        placeholder="City, Country"
                    />
                </div>
                <div className="grid-2">
                    <div>
                        <label className="input-label">LinkedIn</label>
                        <input
                            type="text"
                            value={resumeData.personalInfo.linkedin}
                            onChange={(e) => updatePersonalInfo('linkedin', e.target.value)}
                            placeholder="linkedin.com/in/john"
                        />
                    </div>
                    <div>
                        <label className="input-label">Portfolio / Website</label>
                        <input
                            type="text"
                            value={resumeData.personalInfo.website}
                            onChange={(e) => updatePersonalInfo('website', e.target.value)}
                            placeholder="johndoe.com"
                        />
                    </div>
                </div>
                <div className="input-group">
                    <label className="input-label">Professional Summary</label>
                    <textarea
                        rows={4}
                        value={resumeData.personalInfo.summary}
                        onChange={(e) => updatePersonalInfo('summary', e.target.value)}
                        placeholder="Brief overview of your career and goals..."
                    />
                </div>
            </div>
        </div>
    );

    const renderSectionList = (section, title, fields, labelField = 'title') => (
        <div className="form-section">
            <div className="flex justify-between items-center mb-4">
                <h3 className="form-title">{title}</h3>
                <button
                    onClick={() => addItem(section, fields.reduce((acc, f) => ({ ...acc, [f.key]: '' }), {}))}
                    className="add-btn"
                >
                    <Plus size={16} /> Add {title}
                </button>
            </div>

            {resumeData[section].map((item, index) => (
                <div key={item.id} className="list-item-card">
                    <button
                        onClick={() => removeItem(section, item.id)}
                        className="remove-btn"
                        title="Remove"
                    >
                        <Trash2 size={18} />
                    </button>

                    <div className="grid grid-cols-1 gap-4">
                        {fields.map(field => (
                            <div key={field.key} className={field.fullWidth ? 'col-span-1' : ''}>
                                <label className="input-label">{field.label}</label>
                                {field.type === 'textarea' ? (
                                    <textarea
                                        value={item[field.key]}
                                        onChange={(e) => updateItem(section, item.id, field.key, e.target.value)}
                                        className="bg-white"
                                        rows={3}
                                    />
                                ) : (
                                    <input
                                        type={field.type || "text"}
                                        value={item[field.key]}
                                        onChange={(e) => updateItem(section, item.id, field.key, e.target.value)}
                                        className="bg-white"
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            ))}

            {resumeData[section].length === 0 && (
                <div className="empty-state">
                    No {title.toLowerCase()} added yet.
                </div>
            )}
        </div>
    );

    switch (activeTab) {
        case 'personal':
            return renderPersonal();
        case 'education':
            return renderSectionList('education', 'Education', [
                { key: 'institution', label: 'Institution' },
                { key: 'degree', label: 'Degree' },
                { key: 'startDate', label: 'Start Date' },
                { key: 'endDate', label: 'End Date' },
            ]);
        case 'experience':
            return renderSectionList('experience', 'Experience', [
                { key: 'company', label: 'Company' },
                { key: 'position', label: 'Position' },
                { key: 'startDate', label: 'Start Date' },
                { key: 'endDate', label: 'End Date' },
                { key: 'description', label: 'Description', type: 'textarea', fullWidth: true },
            ]);
        case 'skills':
            return renderSectionList('skills', 'Skills', [
                { key: 'name', label: 'Skill Name' },
                { key: 'level', label: 'Level (Beginner, Expert, etc)' },
            ]);
        case 'projects':
            return renderSectionList('projects', 'Projects', [
                { key: 'name', label: 'Project Name' },
                { key: 'technologies', label: 'Technologies Used' },
                { key: 'link', label: 'Link' },
                { key: 'description', label: 'Description', type: 'textarea', fullWidth: true },
            ]);
        default:
            return null;
    }
}
