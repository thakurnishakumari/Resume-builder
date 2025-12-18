import { useRef } from 'react';
import { getTemplateComponent } from '../templates';
import { dummyResumeData } from '../data/dummyData';
import '../styles/Templates.css';

export default function TemplateThumbnail({ templateId, scale = 0.25 }) {
    const Template = getTemplateComponent(templateId);

    if (!Template) return null;

    return (
        // Wrapper creates the correct footprint in the DOM for the scaled content
        <div
            style={{
                width: `calc(210mm * ${scale})`,
                height: `calc(297mm * ${scale})`,
                position: 'relative',
                backgroundColor: 'white',
                boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)', // shadow-sm
                overflow: 'hidden'
            }}
        >
            {/* Inner creates the full size content and scales it down */}
            <div
                style={{
                    width: '210mm',
                    height: '297mm',
                    transform: `scale(${scale})`,
                    transformOrigin: 'top left',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    pointerEvents: 'none',
                    userSelect: 'none'
                }}
            >
                <Template data={dummyResumeData} />
            </div>
        </div>
    );
}
