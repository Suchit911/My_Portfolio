export interface Project {
  id: string;
  number: string;
  name: string;
  category: 'AI / ML' | 'FULL STACK' | 'AI / DATA' | 'MOBILE' | 'SYSTEMS';
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  previewType: 'sign-language' | 'getdailywork' | 'chess' | 'aqi';
  stats?: { label: string; value: string }[];
}

export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  iconName: string;
  skills: string[];
  progress: number; // visual meter 0-100
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  badge: 'PROJECTS' | 'LEARNING' | 'INDUSTRY VISITS';
  description: string;
  year?: string;
  dateRange?: string;
  technologies?: string[];
}

export interface CertificationItem {
  id: string;
  number: string;
  issuer: string;
  title: string;
  subtitle?: string;
  issueDate: string;
  verified: boolean;
  credentialUrl?: string;
  issuerLogo: 'ibm' | 'azure' | 'nptel' | 'google' | 'servicenow' | 'cisco';
}

export interface PortfolioData {
  personal: {
    name: string;
    title: string;
    subtitle: string;
    bio: string;
    location: string;
    education: {
      degree: string;
      institution: string;
      timeline: string;
      cgpa?: string;
    };
    focusAreas: string[];
    passions: string[];
    status: string;
    availability: string;
    languages: string[];
    interests: string[];
    githubUrl: string;
    linkedinUrl: string;
    resumeUrl: string;
    email: string;
  };
  metrics: {
    label: string;
    value: string;
  }[];
  skillsCategories: SkillCategory[];
  projects: Project[];
  experiences: ExperienceItem[];
  certifications: CertificationItem[];
}

export const PORTFOLIO_DATA: PortfolioData = {
  personal: {
    name: "SUCHIT CHAVAN",
    title: "COMPUTER SCIENCE ENGINEER",
    subtitle: "PROGRAMMER. PROBLEM SOLVER. TECH ENTHUSIAST.",
    bio: "I am a Computer Science Engineering student passionate about building efficient, scalable, and impactful digital solutions. I enjoy turning complex ideas into real-world products using code, AI, and creative problem solving.",
    location: "India",
    education: {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "VIT Bhopal University",
      timeline: "2023 - 2027",
      cgpa: "8.82 / 10.00"
    },
    focusAreas: [
      "Full Stack Development",
      "Artificial Intelligence",
      "Machine Learning",
      "Data Structures & Algorithms"
    ],
    passions: [
      "Clean Code Architecture",
      "Solving Complex Problems",
      "Building Products with Impact",
      "Continuous Technical Learning"
    ],
    status: "Final Year Student • Actively Learning • Open to Opportunities",
    availability: "Available for Opportunities",
    languages: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript"],
    interests: ["AI / ML", "DSA", "Web Dev", "System Design"],
    githubUrl: "https://github.com/Suchit911",
    linkedinUrl: "https://linkedin.com/in/suchit-chavan",
    resumeUrl: "https://drive.google.com/file/d/1OorUlPHNck_cDeMr3uZFRGzP2RV6sbvf/view?usp=sharing",
    email: "suchitschavhan2005@gmail.com"
  },
  metrics: [
    { label: "Technologies", value: "10+" },
    { label: "Major Projects", value: "5+" },
    { label: "DSA Problems", value: "1000+" },
    { label: "Learning & Growth", value: "∞" }
  ],
  skillsCategories: [
    {
      id: "languages",
      number: "01",
      title: "LANGUAGES",
      iconName: "Code2",
      skills: ["Java", "Python", "C++", "JavaScript", "TypeScript"],
      progress: 0
    },
    {
      id: "frontend",
      number: "02",
      title: "FRONTEND",
      iconName: "Layout",
      skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS"],
      progress: 0
    },
    {
      id: "backend",
      number: "03",
      title: "BACKEND",
      iconName: "Server",
      skills: ["Node.js", "Express.js", "RESTful APIs", "Socket.IO"],
      progress: 0
    },
    {
      id: "databases",
      number: "04",
      title: "DATABASES",
      iconName: "Database",
      skills: ["PostgreSQL", "MongoDB", "Supabase"],
      progress: 0
    },
    {
      id: "machine-learning",
      number: "05",
      title: "MACHINE LEARNING / AI",
      iconName: "Cpu",
      skills: ["TensorFlow", "PyTorch", "Scikit-learn", "OpenCV", "NumPy", "Pandas", "LLMs / Generative AI"],
      progress: 0
    },
    {
      id: "cloud-tools",
      number: "06",
      title: "CLOUD & TOOLS",
      iconName: "Cloud",
      skills: ["AWS", "Microsoft Azure", "Docker", "Git", "GitHub"],
      progress: 0
    }
  ],
  projects: [
    {
      id: "getdailywork",
      number: "01",
      name: "GETDAILYWORK",
      category: "FULL STACK",
      description: "AI-powered services marketplace connecting job seekers and employers across 15+ service categories. Includes real-time booking, secure payments, and an AI customer-support assistant using Gemini AI.",
      technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Supabase", "Tailwind"],
      githubUrl: "https://github.com/Suchit911/Get-Daily-Work",
      previewType: "getdailywork"
    },
    {
      id: "airpulse",
      number: "02",
      name: "AIRPULSE AI",
      category: "AI / DATA",
      description: "AI-powered urban air quality intelligence platform delivering 24/48/72-hour AQI forecasting, pollution source analysis, and interactive ward-level heatmaps.",
      technologies: ["React", "TypeScript", "FastAPI", "Python", "TensorFlow", "MapLibre"],
      githubUrl: "https://github.com/Suchit911/AirPulse-AI",
      previewType: "aqi"
    },
    {
      id: "sign-language",
      number: "03",
      name: "SIGNSPEAK AI",
      category: "AI / ML",
      description: "Real-time computer vision system for sign language recognition using Python, OpenCV, and Scikit-learn, supporting all 26 alphabet classes with 92% accuracy.",
      technologies: ["Python", "OpenCV", "Scikit-learn", "NumPy", "Pandas"],
      githubUrl: "https://github.com/Suchit911/Sign-Language-Detection-using-Machine-Learning",
      previewType: "sign-language"
    },
    {
      id: "chess-arena",
      number: "04",
      name: "CHESS ARENA",
      category: "FULL STACK",
      description: "Real-time multiplayer chess platform supporting online multiplayer, local pass-and-play, and AI-powered matches against Stockfish 16.",
      technologies: ["React", "TypeScript", "Node.js", "Socket.IO", "MongoDB", "Tailwind"],
      githubUrl: "https://github.com/Suchit911/Chess-Arena",
      previewType: "chess"
    }
  ],
  experiences: [
    {
      id: "exp-1",
      company: "Personal & Academic Projects",
      role: "PROJECTS",
      badge: "PROJECTS",
      description: "Built end-to-end full stack web applications, computer vision models, real-time chess engine, and smart analytics platforms."
    },
    {
      id: "exp-2",
      company: "Learning & Development",
      role: "LEARNING",
      badge: "LEARNING",
      description: "Consistent practical learning through academic coursework, problem solving, open-source building, and developer certifications."
    },
    {
      id: "exp-3",
      company: "Experiential Learning",
      role: "INDUSTRY VISITS",
      badge: "INDUSTRY VISITS",
      description: "Visited leading organizations including T-Hub, T-Works, L&T Hyderabad, and BSNL to gain exposure to industry environments and workflows."
    }
  ],
  certifications: [
    {
      id: "cert-1",
      number: "01",
      issuer: "IBM",
      title: "IBM Generative AI",
      issueDate: "",
      verified: true,
      credentialUrl: "https://drive.google.com/file/d/1TgN5YvHTx1x3DVsbtfkvpTCUXsTT_p1J/view?usp=sharing",
      issuerLogo: "ibm"
    },
    {
      id: "cert-2",
      number: "02",
      issuer: "Microsoft",
      title: "DP-900: Azure Data Fundamentals",
      issueDate: "",
      verified: true,
      credentialUrl: "https://drive.google.com/file/d/1VLrQAoAYfauOH3r6-SOHCS47ciVUNuon/view?usp=drive_link",
      issuerLogo: "azure"
    },
    {
      id: "cert-3",
      number: "03",
      issuer: "Google / Coursera",
      title: "The Bits and Bytes of Computer Networking",
      issueDate: "",
      verified: true,
      credentialUrl: "https://drive.google.com/file/d/1Bp1oRGTXXl-3XceB9MH0rsMBewif_ywA/view?usp=sharing",
      issuerLogo: "google"
    },
    {
      id: "cert-4",
      number: "04",
      issuer: "NPTEL (IIT Madras)",
      title: "Introduction to Machine Learning",
      issueDate: "",
      verified: true,
      credentialUrl: "https://drive.google.com/file/d/14f8HSEiGnv5yMNEIYDVvi2jV_ji7gNB5/view?usp=drive_link",
      issuerLogo: "nptel"
    }
  ]
};
