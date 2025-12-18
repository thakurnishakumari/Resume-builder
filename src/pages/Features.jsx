import Navbar from '../components/Navbar';
import '../styles/Pages.css';
import { useResume } from '../context/ResumeContext';
import { useNavigate } from 'react-router-dom';
import { dummyResumeData } from '../data/dummyData';
import {
    Zap,
    Shield,
    Layout,
    Download,
    CheckCircle,
    Smartphone
} from 'lucide-react';

export default function Features() {
    const { setResumeData } = useResume();
    const navigate = useNavigate();

    const handleTryNow = () => {
        setResumeData({ ...dummyResumeData });
        navigate('/editor');
    };

    const featureList = [
        {
            icon: Zap,
            title: 'Instant Live Preview',
            desc: 'See your changes immediately as you type. No more guessing how your resume will look. Our real-time editor ensures what you see is what you get.'
        },
        {
            icon: Download,
            title: 'One-Click PDF Export',
            desc: 'Download your resume in high-quality PDF format instantly. Perfect for emailing to recruiters or uploading to application portals.'
        },
        {
            icon: Shield,
            title: 'Privacy Focused',
            desc: 'Your data stays on your device. We use local storage to save your progress, so you don\'t need to create an account or fear data breaches.'
        },
        {
            icon: Layout,
            title: 'Professional Templates',
            desc: 'Choose from a variety of ATS-friendly templates designed by career experts. From creative to corporate, we have a style for every job.'
        },
        {
            icon: CheckCircle,
            title: 'ATS Friendly',
            desc: 'Our templates are built to be easily readable by Applicant Tracking Systems (ATS), increasing your chances of getting past the bots.'
        },
        {
            icon: Smartphone,
            title: 'Mobile Optimized',
            desc: 'Edit your resume on the go. Our fully responsive design allows you to make quick updates from your phone or tablet anywhere, anytime.'
        }
    ];

    return (
        <div className="page-container">
            <Navbar />

            <header className="page-header">
                <h1 className="page-title">Powerful Features</h1>
                <p className="page-subtitle">
                    Everything you need to create a job-winning resume.
                    Simple, fast, and professional tools at your fingertips.
                </p>
            </header>

            <main className="page-content">
                <div className="features-grid">
                    {featureList.map((feature, index) => (
                        <div key={index} className="feature-card">
                            <div className="feature-icon-wrapper">
                                <feature.icon size={32} />
                            </div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-desc">{feature.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-16 p-10 bg-blue-50 rounded-2xl border border-blue-100">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Ready to build your resume?</h2>
                    <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
                        Join thousands of job seekers who have successfully landed interviews using our free resume builder.
                    </p>
                    <button
                        onClick={handleTryNow}
                        className="bg-blue-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-blue-700 transition shadow-lg"
                    >
                        Create Resume Now
                    </button>
                </div>
            </main>

            <footer className="footer">
                <div className="container">
                    <p>© {new Date().getFullYear()} ResumeBuilder. Built with React.</p>
                </div>
            </footer>
        </div>
    );
}
