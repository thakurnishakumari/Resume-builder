import { createContext, useContext, useState, useEffect } from 'react';

const ResumeContext = createContext();

const initialResumeState = {
  personalInfo: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    address: '',
    website: '',
    linkedin: '',
    github: '',
    summary: '',
    photoUrl: '' // For user uploaded photo
  },
  education: [
    {
      id: 1,
      institution: '',
      degree: '',
      startDate: '',
      endDate: '',
      gpa: '',
      description: ''
    }
  ],
  experience: [
    {
      id: 1,
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '' // Can be bullet points separated by newlines
    }
  ],
  skills: [
    { id: 1, name: '', level: 'Expert' }
  ],
  projects: [
    {
      id: 1,
      name: '',
      technologies: '',
      link: '',
      description: ''
    }
  ],
  languages: [
    { id: 1, name: '', proficiency: 'Native' }
  ],
  certifications: [
    { id: 1, name: '', issuer: '', date: '' }
  ]
};

// Initial template is the first one
const initialTemplate = 'modern'; 

export const ResumeProvider = ({ children }) => {
  const [resumeData, setResumeData] = useState(() => {
    const saved = localStorage.getItem('resumeData');
    return saved ? JSON.parse(saved) : initialResumeState;
  });

  const [selectedTemplate, setSelectedTemplate] = useState(() => {
    return localStorage.getItem('selectedTemplate') || initialTemplate;
  });

  useEffect(() => {
    localStorage.setItem('resumeData', JSON.stringify(resumeData));
    localStorage.setItem('selectedTemplate', selectedTemplate);
  }, [resumeData, selectedTemplate]);

  const updatePersonalInfo = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }));
  };

  const addItem = (section, item) => {
    setResumeData(prev => ({
      ...prev,
      [section]: [...prev[section], { ...item, id: Date.now() }]
    }));
  };

  const removeItem = (section, id) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter(item => item.id !== id)
    }));
  };

  const updateItem = (section, id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].map(item => 
        item.id === id ? { ...item, [field]: value } : item
      )
    }));
  };

  const reorderItem = (section, fromIndex, toIndex) => {
    // Basic reorder logic if needed later
  };

  const resetResume = () => {
      setResumeData(initialResumeState);
  }

  return (
    <ResumeContext.Provider value={{
      resumeData,
      setResumeData,
      selectedTemplate,
      setSelectedTemplate,
      updatePersonalInfo,
      addItem,
      removeItem,
      updateItem,
      resetResume
    }}>
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => useContext(ResumeContext);
