import { useNavigate } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { FileText, Award, Smartphone, Briefcase, PenTool, Layout, Globe, Cpu, Hash, Layers } from 'lucide-react';
import Navbar from '../components/Navbar';
import TemplateThumbnail from '../components/TemplateThumbnail';
import { dummyResumeData } from '../data/dummyData';
import '../styles/Home.css';

const templates = [
    { id: 'modern', name: 'Modern Tech', description: 'Clean and digital-first design perfect for developers.', icon: Cpu, color: '#3b82f6' },
    { id: 'professional', name: 'Corporate Pro', description: 'Traditional and authoritative for business roles.', icon: Briefcase, color: '#475569' },
    { id: 'creative', name: 'Creative UI', description: 'Bold colors and unique layout for designers.', icon: PenTool, color: '#ec4899' },
    { id: 'academic', name: 'Academic CV', description: 'Detailed and structured for research and academia.', icon: FileText, color: '#059669' },
    { id: 'compact', name: 'Compact', description: 'Fit everything on one page efficiently.', icon: Layout, color: '#d97706' },
    { id: 'minimalist', name: 'Minimalist', description: 'Simple, airy, and very easy to read.', icon: FileText, color: '#000000' },
    { id: 'executive', name: 'Executive', description: 'High-level layout for senior management roles.', icon: Award, color: '#1e3a8a' },
    { id: 'elegant', name: 'Elegant Serif', description: 'Sophisticated typography for writers.', icon: Award, color: '#7c3aed' },
    { id: 'bold', name: 'Bold Header', description: 'Stand out with a strong introduction.', icon: Globe, color: '#ef4444' },
    { id: 'timeline', name: 'Timeline', description: 'Showcase your career progression.', icon: Hash, color: '#14b8a6' },
    { id: 'data', name: 'Analyst', description: 'Structured for data-heavy profiles.', icon: Layers, color: '#6366f1' },
    { id: 'classic', name: 'Classic', description: 'The timeless standard format.', icon: FileText, color: '#334155' },
];

export default function Home() {
    const { setSelectedTemplate, setResumeData } = useResume();
    const navigate = useNavigate();

    const handleSelectTemplate = (id) => {
        setSelectedTemplate(id);
        // Load dummy data for instant preview
        setResumeData({ ...dummyResumeData });
        navigate('/editor');
    };

    return (
        <div className="home-container">
            <Navbar />

            {/* Hero Section */}
            <header className="hero-header">
                <div className="container">
                    <h1 className="hero-title">
                        Build Your <span>Dream Resume</span>
                    </h1>
                    <p className="hero-subtitle">
                        Choose from 10 professional templates designed for every career path.
                        Free, fast, and privacy-friendly.
                    </p>
                    <button
                        onClick={() => document.getElementById('templates').scrollIntoView({ behavior: 'smooth' })}
                        className="cta-button"
                    >
                        Choose a Template
                    </button>
                </div>
            </header>

            {/* Template Gallery */}
            <section id="templates" className="templates-section">
                <h2 className="section-title">Select a Template</h2>
                <div className="templates-grid">
                    {templates.map((template) => {
                        return (
                            <div
                                key={template.id}
                                onClick={() => handleSelectTemplate(template.id)}
                                className="template-card"
                            >
                                <div className="card-preview">
                                    {/* We calculate scale based on container width approx 300px vs 210mm (~800px) -> ~0.35 */}
                                    <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
                                        <TemplateThumbnail templateId={template.id} scale={0.28} />
                                    </div>

                                    <div className="preview-badge">Preview</div>
                                </div>
                                <div className="card-content">
                                    <h3 className="template-name">{template.name}</h3>
                                    <p className="template-desc">{template.description}</p>
                                    <button className="use-template-btn">
                                        Use Template
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <p>© {new Date().getFullYear()} ResumeBuilder. Built with React.</p>
                </div>
            </footer>
        </div>
    );
}
