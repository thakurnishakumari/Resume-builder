import { useResume } from '../context/ResumeContext';
import { getTemplateComponent } from '../templates';

export default function ResumePreview() {
    const { resumeData, selectedTemplate } = useResume();
    const Template = getTemplateComponent(selectedTemplate);

    if (!Template) return <div className="p-10 text-center">Select a template</div>;

    return (
        <div className="w-full h-full bg-white text-black box-border" style={{ minHeight: '100%' }}>
            <Template data={resumeData} />
        </div>
    );
}
