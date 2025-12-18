export const dummyResumeData = {
    personalInfo: {
        fullName: "Alex Morgan",
        jobTitle: "Senior Full Stack Developer",
        email: "alex.morgan@example.com",
        phone: "+1 (555) 123-4567",
        address: "San Francisco, CA",
        website: "alexmorgan.dev",
        linkedin: "linkedin.com/in/alexmorgan",
        github: "github.com/alexmorgan",
        summary: "Innovative Senior Full Stack Developer with 7+ years of experience in building scalable web applications. Proficient in the MERN stack and cloud architecture. Proven track record of leading teams and delivering high-impact projects on time. Passionate about clean code, performance optimization, and user-centric design.",
        photoUrl: ""
    },
    education: [
        {
            id: 1,
            institution: "University of California, Berkeley",
            degree: "Master of Science in Computer Science",
            startDate: "2016",
            endDate: "2018",
            description: "Specialized in Artificial Intelligence and Distributed Systems. Graduated with honors (GPA 3.9/4.0)."
        },
        {
            id: 2,
            institution: "University of Washington",
            degree: "Bachelor of Science in Software Engineering",
            startDate: "2012",
            endDate: "2016",
            description: "Dean's List all semesters. Capstone project focused on real-time data visualization."
        }
    ],
    experience: [
        {
            id: 1,
            company: "TechFlow Solutions",
            position: "Senior Software Engineer",
            startDate: "2021",
            endDate: "Present",
            current: true,
            description: "• Spearheaded the migration of legacy monoliths to microservices, reducing deployment time by 40%.\n• Mentored a team of 5 junior developers, conducting code reviews and technical workshops.\n• Architected a real-time collaboration tool using WebSockets and Redis, serving 10k+ daily users."
        },
        {
            id: 2,
            company: "Creative Pulse Agency",
            position: "Full Stack Developer",
            startDate: "2018",
            endDate: "2021",
            current: false,
            description: "• Developed and maintained client websites using React and Node.js.\n• Integrated third-party payment gateways (Stripe, PayPal) decreasing transaction errors by 25%.\n• Collaborated with designers to implement pixel-perfect UIs from Figma prototypes."
        }
    ],
    skills: [
        { id: 1, name: "JavaScript (ES6+)", level: "Expert" },
        { id: 2, name: "React & Redux", level: "Expert" },
        { id: 3, name: "Node.js & Express", level: "Advanced" },
        { id: 4, name: "Python / Django", level: "Intermediate" },
        { id: 5, name: "PostgreSQL & MongoDB", level: "Advanced" },
        { id: 6, name: "AWS (EC2, S3, Lambda)", level: "Intermediate" },
        { id: 7, name: "Docker & Kubernetes", level: "Intermediate" },
        { id: 8, name: "Git & CI/CD", level: "Expert" }
    ],
    projects: [
        {
            id: 1,
            name: "E-Commerce Dashboard",
            technologies: "React, Firebase, Stripe API",
            link: "dashboard.alexmorgan.dev",
            description: "A comprehensive analytics dashboard for online retailers. Features include real-time sales tracking, inventory management, and automated reporting. Improved data visualization for clients by 50%."
        },
        {
            id: 2,
            name: "TaskMaster AI",
            technologies: "Python, OpenAI API, React Native",
            link: "taskmaster.app",
            description: "Mobile productivity app that uses AI to prioritize tasks. Reached 5,000 active users in the first month. Implemented natural language processing to parse user inputs automatically."
        }
    ],
    languages: [
        { id: 1, name: "English", proficiency: "Native" },
        { id: 2, name: "Spanish", proficiency: "Conversational" }
    ],
    certifications: [
        { id: 1, name: "AWS Certified Solutions Architect", issuer: "Amazon Web Services", date: "2022" }
    ]
};
