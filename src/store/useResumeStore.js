import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const demoData = {
  personal: {
    fullName: 'Aryan Sharma',
    email: 'aryan.sharma@email.com',
    phone: '+91 98765 43210',
    location: 'Bangalore, India',
    title: 'Full-Stack Developer',
    summary: 'Passionate full-stack developer with 3+ years of experience building scalable web applications. Proficient in React, Node.js, and cloud technologies. Led a team of 4 developers to deliver a fintech platform serving 50,000+ users. Strong advocate for clean code, test-driven development, and continuous learning.',
    linkedin: 'https://linkedin.com/in/aryansharma',
    github: 'https://github.com/aryansharma',
    website: 'https://aryansharma.dev',
  },
  education: [
    {
      id: 'edu-1',
      institution: 'Indian Institute of Technology, Delhi',
      degree: 'Bachelor of Technology',
      field: 'Computer Science & Engineering',
      startYear: '2018',
      endYear: '2022',
      gpa: '8.7/10',
      description: 'Graduated with honors. Active member of the coding club and hackathon team.',
    },
    {
      id: 'edu-2',
      institution: 'Delhi Public School, R.K. Puram',
      degree: 'Higher Secondary (XII)',
      field: 'Science (PCM)',
      startYear: '2016',
      endYear: '2018',
      gpa: '95.4%',
      description: 'School topper in Computer Science. National Science Olympiad finalist.',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'Razorpay',
      role: 'Software Engineer II',
      startDate: '2022-07',
      endDate: '',
      current: true,
      description: 'Building and maintaining payment processing microservices handling 1M+ daily transactions.',
      bullets: [
        'Reduced API response time by 40% by implementing Redis caching layer',
        'Led migration of legacy monolith to microservices architecture serving 50K+ merchants',
        'Mentored 3 junior developers and conducted 20+ code reviews per sprint',
        'Implemented real-time fraud detection system reducing chargebacks by 25%',
      ],
    },
    {
      id: 'exp-2',
      company: 'Flipkart',
      role: 'Software Engineering Intern',
      startDate: '2021-05',
      endDate: '2021-12',
      current: false,
      description: 'Worked on the seller dashboard team improving merchant experience.',
      bullets: [
        'Developed React components for seller analytics dashboard used by 10K+ sellers',
        'Built automated testing pipeline reducing QA time by 30%',
        'Collaborated with UX team to redesign order management flow',
      ],
    },
  ],
  skills: {
    technical: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL'],
    soft: ['Leadership', 'Communication', 'Problem Solving', 'Team Collaboration'],
    languages: ['English – Fluent', 'Hindi – Native', 'Japanese – Basic'],
    tools: ['AWS', 'Docker', 'Git', 'Figma', 'Jira', 'VS Code'],
  },
  projects: [
    {
      id: 'proj-1',
      name: 'PayTrack — Expense Management Platform',
      description: 'A full-stack expense tracking application with AI-powered categorization and spending insights for personal and team finance management.',
      techStack: ['React', 'Node.js', 'PostgreSQL', 'OpenAI API', 'Stripe'],
      liveUrl: 'https://paytrack.aryansharma.dev',
      repoUrl: 'https://github.com/aryansharma/paytrack',
      highlights: [
        'Serves 2,000+ active users with 99.9% uptime',
        'AI categorization accuracy of 94% across 50+ spending categories',
        'Reduced manual data entry by 70% with smart receipt scanning',
      ],
    },
    {
      id: 'proj-2',
      name: 'DevConnect — Developer Social Network',
      description: 'A social platform for developers to share projects, collaborate on open-source, and find mentors in their tech stack.',
      techStack: ['Next.js', 'GraphQL', 'MongoDB', 'Socket.io', 'AWS'],
      liveUrl: 'https://devconnect.aryansharma.dev',
      repoUrl: 'https://github.com/aryansharma/devconnect',
      highlights: [
        'Real-time messaging with WebSocket supporting 500+ concurrent users',
        'GraphQL API with 15+ optimized queries and mutations',
        'Featured on Product Hunt with 200+ upvotes',
      ],
    },
    {
      id: 'proj-3',
      name: 'CodeReview Bot',
      description: 'An AI-powered GitHub bot that automatically reviews pull requests, suggests improvements, and enforces coding standards.',
      techStack: ['Python', 'FastAPI', 'OpenAI API', 'GitHub API', 'Docker'],
      liveUrl: '',
      repoUrl: 'https://github.com/aryansharma/codereview-bot',
      highlights: [
        'Installed by 50+ repositories with 1,000+ PRs reviewed',
        'Catches 85% of common code issues before human review',
        'Reduced average PR review time from 4 hours to 45 minutes',
      ],
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Solutions Architect – Associate',
      issuer: 'Amazon Web Services',
      date: '2023-06',
      credentialUrl: 'https://aws.amazon.com/verification',
    },
  ],
  achievements: [
    'Winner — Smart India Hackathon 2021 (National Level)',
    'Top 100 — Google Code Jam 2022',
    'Published technical article on Medium with 15,000+ reads',
  ],
};

const initialState = {
  currentStep: 0,
  selectedTemplate: 'modern',
  resumeData: demoData,
  aiSuggestions: [],
};

const useResumeStore = create(
  persist(
    (set) => ({
      ...initialState,

      setCurrentStep: (step) => set({ currentStep: step }),

      setSelectedTemplate: (t) => set({ selectedTemplate: t }),

      updatePersonal: (data) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            personal: { ...state.resumeData.personal, ...data },
          },
        })),

      addEducation: (edu) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: [...state.resumeData.education, { ...edu, id: `edu-${Date.now()}` }],
          },
        })),

      updateEducation: (id, data) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: state.resumeData.education.map((e) =>
              e.id === id ? { ...e, ...data } : e
            ),
          },
        })),

      removeEducation: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: state.resumeData.education.filter((e) => e.id !== id),
          },
        })),

      addExperience: (exp) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: [...state.resumeData.experience, { ...exp, id: `exp-${Date.now()}` }],
          },
        })),

      updateExperience: (id, data) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: state.resumeData.experience.map((e) =>
              e.id === id ? { ...e, ...data } : e
            ),
          },
        })),

      removeExperience: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: state.resumeData.experience.filter((e) => e.id !== id),
          },
        })),

      updateSkills: (category, skills) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: { ...state.resumeData.skills, [category]: skills },
          },
        })),

      addProject: (proj) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: [...state.resumeData.projects, { ...proj, id: `proj-${Date.now()}` }],
          },
        })),

      updateProject: (id, data) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: state.resumeData.projects.map((p) =>
              p.id === id ? { ...p, ...data } : p
            ),
          },
        })),

      removeProject: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: state.resumeData.projects.filter((p) => p.id !== id),
          },
        })),

      addCertification: (cert) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            certifications: [
              ...state.resumeData.certifications,
              { ...cert, id: `cert-${Date.now()}` },
            ],
          },
        })),

      removeCertification: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            certifications: state.resumeData.certifications.filter((c) => c.id !== id),
          },
        })),

      setAchievements: (list) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            achievements: list,
          },
        })),

      setAiSuggestions: (suggestions) => set({ aiSuggestions: suggestions }),

      resetStore: () => set(initialState),
    }),
    {
      name: 'resume-builder-storage',
    }
  )
);

export default useResumeStore;
