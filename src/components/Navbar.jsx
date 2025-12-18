import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Menu, X } from 'lucide-react';
import '../styles/Navbar.css';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    <Link to="/" className="nav-brand">
                        <FileText size={28} className="text-blue-600" />
                        Resume<span>Builder</span>
                    </Link>

                    <button
                        className="mobile-menu-btn"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                        <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Templates</Link>
                        <Link to="/features" className="nav-link" onClick={() => setIsMenuOpen(false)}>Features</Link>
                        <Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About</Link>
                        <Link
                            to="/"
                            onClick={() => {
                                setIsMenuOpen(false);
                                document.getElementById('templates')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="nav-cta"
                        >
                            Create My Resume
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
