import { useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import { useResume } from '../context/ResumeContext';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, RotateCcw, Save } from 'lucide-react';
import ResumePreview from '../components/ResumePreview';
import EditorForm from '../components/EditorForm';
import '../styles/Editor.css';

export default function Editor() {
    const { resetResume } = useResume();
    const componentRef = useRef();
    const [activeTab, setActiveTab] = useState('personal');

    const handlePrint = useReactToPrint({
        contentRef: componentRef, // Updated for newer versions of react-to-print
        documentTitle: 'Resume',
    });

    // Fallback for older react-to-print versions if necessary
    // const handlePrint = useReactToPrint({
    //   content: () => componentRef.current,
    //   documentTitle: 'Resume',
    // });

    return (
        <div className="editor-container">
            {/* Top Bar */}
            <header className="editor-header">
                <div className="header-left">
                    <Link to="/" className="back-link">
                        <ArrowLeft size={20} /> Templates
                    </Link>
                    <div className="header-divider"></div>
                    <h1 className="header-title">Resume Editor</h1>
                </div>
                <div className="header-right">
                    <button
                        onClick={() => { if (window.confirm('Reset all data?')) resetResume(); }}
                        className="reset-btn"
                    >
                        <RotateCcw size={16} /> Reset
                    </button>
                    <button
                        onClick={handlePrint}
                        className="download-btn"
                    >
                        <Download size={18} /> Download PDF
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <div className="editor-main">
                {/* Editor Sidebar */}
                <div className="editor-sidebar custom-scrollbar">
                    <div className="tabs-nav">
                        {['personal', 'education', 'experience', 'skills', 'projects'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                    <div className="editor-form-content custom-scrollbar">
                        <EditorForm activeTab={activeTab} />
                    </div>
                </div>

                {/* Preview Area */}
                <div className="preview-area custom-scrollbar">
                    <div className="preview-paper">
                        {/* The Resume Component to Print */}
                        <div ref={componentRef}>
                            <ResumePreview />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
