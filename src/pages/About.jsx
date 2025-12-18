import Navbar from '../components/Navbar';
import '../styles/Pages.css';
import { Heart, Globe, Users } from 'lucide-react';

export default function About() {
    return (
        <div className="page-container">
            <Navbar />

            <header className="page-header">
                <h1 className="page-title">About Us</h1>
                <p className="page-subtitle">
                    We are on a mission to democratize professional career tools.
                    ResumeBuilder helps you put your best foot forward, completely free.
                </p>
            </header>

            <main className="page-content">

                <section className="about-section">
                    <div className="about-text">
                        <h2>Our Story</h2>
                        <p>
                            Started in 2024, ResumeBuilder was born out of frustration with existing resume tools that were either too expensive, too complex, or required account sign-ups just to download a simple PDF.
                        </p>
                        <p>
                            We believe that everyone deserves a high-quality resume, regardless of their budget. That's why we built this open-source tool to be fast, private, and free forever. We focus on clean design and ATS compatibility to ensure your profile stands out.
                        </p>
                    </div>
                    <div className="about-image">
                        <img
                            src="/team.jpg"
                            alt="Our Team"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </section>

                <section className="mb-20">
                    <h2 className="text-center text-3xl font-bold mb-12">Our Core Values</h2>
                    <div className="values-grid">
                        <div className="value-card">
                            <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Heart className="text-red-500" size={32} />
                            </div>
                            <h3 className="value-title">Users First</h3>
                            <p className="text-slate-600">We prioritize user experience and privacy above all else. No ads, no tracking.</p>
                        </div>
                        <div className="value-card">
                            <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Globe className="text-blue-500" size={32} />
                            </div>
                            <h3 className="value-title">Accessibility</h3>
                            <p className="text-slate-600">Our tools are designed to be accessible to everyone, everywhere, on any device.</p>
                        </div>
                        <div className="value-card">
                            <div className="bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Users className="text-green-500" size={32} />
                            </div>
                            <h3 className="value-title">Community</h3>
                            <p className="text-slate-600">Built by developers for the community. We love feedback and open collaboration.</p>
                        </div>
                    </div>
                </section>

            </main>

            <footer className="footer">
                <div className="container">
                    <p>© {new Date().getFullYear()} ResumeBuilder. Built with React.</p>
                </div>
            </footer>
        </div>
    );
}
