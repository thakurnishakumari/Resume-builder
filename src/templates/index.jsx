import ModernTemplate from './Modern.jsx';
import ProfessionalTemplate from './Professional.jsx';
import CreativeTemplate from './Creative.jsx';
import AcademicTemplate from './Academic.jsx';
import CompactTemplate from './Compact.jsx';
import MinimalistTemplate from './Minimalist.jsx';
import ExecutiveTemplate from './Executive.jsx';

// Reusing components with different styles for the others if needed, 
// but we just added 2 fresh unique ones.

export const getTemplateComponent = (id) => {
    switch (id) {
        case 'modern': return ModernTemplate;
        case 'professional': return ProfessionalTemplate;
        case 'creative': return CreativeTemplate;
        case 'academic': return AcademicTemplate;
        case 'compact': return CompactTemplate;
        case 'minimalist': return MinimalistTemplate;
        case 'executive': return ExecutiveTemplate;

        // Variants reusing existing components
        case 'elegant': return (props) => <ProfessionalTemplate {...props} variant="elegant" />;
        case 'bold': return (props) => <CreativeTemplate {...props} variant="bold" />;
        case 'timeline': return (props) => <ModernTemplate {...props} variant="timeline" />;
        case 'data': return (props) => <AcademicTemplate {...props} variant="data" />;
        case 'classic': return (props) => <ProfessionalTemplate {...props} variant="classic" />;

        default: return ModernTemplate;
    }
};
