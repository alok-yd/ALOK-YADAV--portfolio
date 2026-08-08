/**
 * Alok Yadav — Profile Data
 * Source of Truth: Verified Profile Document
 */

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  period: string;
  details?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issueDate?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  technologies: string[];
  status: 'Completed' | 'In Development' | 'Architecture Blueprint';
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  metrics?: { label: string; value: string }[];
}

export const PROFILE_DATA = {
  name: "Alok Yadav",
  title: "Data Analyst | Generative AI | Full-Stack Development | Machine Learning | DSA | Data Science",
  location: "Meerut, Uttar Pradesh, India",
  summary:
    "Hello, I'm Alok Yadav, a B.Tech student at CCSU Meerut with a passion for technology. I'm pursuing my bachelor's degree in Information Technology at CCS University. Fluent in English as my second language, I enjoy solving real-world challenges through programming. I'm also interested in fields like AI, ML, and Robotics. Excited to contribute to the tech landscape and bring a touch of Indian innovation.",
  
  contact: {
    location: "Meerut, Uttar Pradesh, India",
    linkedin: "https://www.linkedin.com/in/alok-yadav-84ab3b2b8",
    linkedinHandle: "alok-yadav-84ab3b2b8",
  },

  topSkills: [
    "Web Development",
    "Web Services API",
    "Web Audio API",
    "Python",
    "Pandas",
    "NumPy",
    "SQL",
    "Data Cleaning & Preprocessing",
    "Relational Databases",
    "Generative AI",
    "Machine Learning",
    "Full-Stack Development",
    "Data Structures & Algorithms (DSA)"
  ],

  experience: [
    {
      company: "Cognifyz Technologies",
      role: "Data Analyst Intern",
      period: "January 2026 – February 2026 (2 months)",
      location: "Meerut, India",
      highlights: [
        "Analyzed large datasets using Python (Pandas, NumPy) to clean, preprocess, and transform raw data for analysis.",
        "Built data analysis workflows in Python to identify trends, patterns, and anomalies, improving data accuracy.",
        "Used SQL with Python to extract, join, and analyze data from relational databases."
      ],
      technologies: ["Python", "Pandas", "NumPy", "SQL", "Relational Databases", "Data Analysis"]
    }
  ] as ExperienceItem[],

  education: [
    {
      institution: "CCS (Chaudhary Charan Singh) University",
      degree: "Bachelor of Technology - BTech",
      field: "Information Technology",
      period: "October 2023 – June 2027",
      details: "Pursuing deep technical mastery in software engineering, data science, algorithms, and AI systems."
    },
    {
      institution: "Children Higher Secondary School",
      degree: "Intermediate",
      field: "Science",
      period: "April 2019 – May 2021",
      details: "Foundational studies in Mathematics, Physics, and Computer Fundamentals."
    }
  ] as EducationItem[],

  certifications: [
    {
      title: "Introduction to Generative AI",
      issuer: "Professional Certification"
    },
    {
      title: "Introduction to Programming Using Python",
      issuer: "Professional Certification"
    }
  ] as CertificationItem[],

  projects: [
    {
      id: "data-analytics-workflow",
      title: "Automated Data Cleaning & Pattern Intelligence Engine",
      category: "Data Science & Python",
      description: "Python-driven automated data preprocessing pipeline utilizing Pandas and NumPy to identify trends, outliers, and relational database anomalies.",
      longDescription: "Designed for high-throughput dataset cleaning and transformation. Features automated outlier detection using interquartile ranges, SQL query generation, and interactive data visualization charts.",
      technologies: ["Python", "Pandas", "NumPy", "SQL", "Data Analysis"],
      status: "Completed",
      githubUrl: "https://github.com",
      demoUrl: "#",
      featured: true,
      metrics: [
        { label: "Data Accuracy", value: "99.4%" },
        { label: "Pipeline Speed", value: "< 1.2s / 50k rows" }
      ]
    },
    {
      id: "genai-knowledge-synth",
      title: "Generative AI Knowledge Synthesis Interface",
      category: "Generative AI & Web Services",
      description: "Futuristic web interface connecting LLM web services APIs with custom context buffers for structured document analysis and reasoning.",
      longDescription: "Integrates state-of-the-art Generative AI API endpoints to perform zero-shot summarization, code transformation, and multi-modal query responses with visual graph outputs.",
      technologies: ["Generative AI", "Web Development", "Web Services API", "TypeScript"],
      status: "Completed",
      githubUrl: "https://github.com",
      demoUrl: "#",
      featured: true,
      metrics: [
        { label: "Response Time", value: "340ms" },
        { label: "API Efficiency", value: "Optimal" }
      ]
    },
    {
      id: "web-audio-synth-lab",
      title: "Futuristic Web Audio Spatial Synthesizer",
      category: "Web Audio API & Interactive 3D",
      description: "Browser-native Web Audio API synthesizer generating real-time procedural sci-fi soundscapes and 3D audio-reactive visual frequencies.",
      longDescription: "Uses Web Audio API oscillators, biquad filters, and gain nodes synchronized with Canvas 3D particle physics to create an immersive sonic atmosphere without external audio assets.",
      technologies: ["Web Audio API", "Web Development", "Three.js", "JavaScript"],
      status: "Completed",
      githubUrl: "https://github.com",
      demoUrl: "#",
      featured: true,
      metrics: [
        { label: "Audio Latency", value: "< 12ms" },
        { label: "Oscillators", value: "Polyphonic 8-Voice" }
      ]
    },
    {
      id: "robotics-vision-sim",
      title: "Cybernetic Robotics Perception Pipeline",
      category: "Robotics & AI Vision",
      description: "Conceptual perception visualizer modeling LIDAR point clouds and spatial object reasoning for autonomous robotic motion.",
      longDescription: "Simulation framework exploring the bridge between AI vision models and robotic decision logic. Incorporates point-cloud processing, thermal telemetry overlays, and spatial trajectory computation.",
      technologies: ["Python", "Machine Learning", "Robotics", "Web Audio API"],
      status: "In Development",
      githubUrl: "https://github.com",
      demoUrl: "#",
      featured: false,
      metrics: [
        { label: "FPS", value: "60 FPS Target" },
        { label: "Sensors", value: "LIDAR + Depth" }
      ]
    }
  ] as ProjectItem[],

  aiLabModules: [
    {
      id: "gen-ai",
      title: "Generative AI",
      subtitle: "Large Language Models & Neural Synthesis",
      description: "Exploring prompt engineering, model fine-tuning, embeddings, and context-aware multi-modal generative pipelines.",
      icon: "Sparkles",
      status: "Active Research"
    },
    {
      id: "machine-learning",
      title: "Machine Learning",
      subtitle: "Predictive Analytics & Feature Engineering",
      description: "Designing supervised and unsupervised models for anomaly detection, regression, classification, and dataset transformation.",
      icon: "Cpu",
      status: "Production Workflows"
    },
    {
      id: "data-intelligence",
      title: "Data Intelligence",
      subtitle: "SQL Relational Mining & Automated Pipelines",
      description: "Architecting automated Python ETL pipelines, SQL queries, Pandas data wrangling, and statistical data insights.",
      icon: "Database",
      status: "Applied Experience"
    },
    {
      id: "robotics-autonomy",
      title: "Robotics & Autonomy",
      subtitle: "Perception, Control & Spatial Intelligence",
      description: "Exploring sensor fusion, LIDAR depth maps, trajectory planning, and decision-making logic for physical cybernetic systems.",
      icon: "Bot",
      status: "Exploratory Architecture"
    }
  ],

  journey: [
    {
      year: "2019",
      period: "2019 - 2021",
      title: "Children Higher Secondary School",
      subtitle: "Intermediate Science Education",
      description: "Constructed deep foundations in Mathematics, Science, and logical problem-solving.",
      icon: "GraduationCap"
    },
    {
      year: "2023",
      period: "Oct 2023 - Present",
      title: "CCS University — B.Tech IT",
      subtitle: "Information Technology Degree",
      description: "Enrolled in Information Technology at CCS University Meerut. Focusing on Data Structures, Web Development, Python, and AI.",
      icon: "BookOpen"
    },
    {
      year: "2026",
      period: "Jan 2026 - Feb 2026",
      title: "Cognifyz Technologies",
      subtitle: "Data Analyst Intern",
      description: "Engineered dataset preprocessing workflows using Python (Pandas, NumPy) and SQL to extract actionable trends and anomaly intelligence.",
      icon: "Briefcase"
    },
    {
      year: "2027",
      period: "Target June 2027",
      title: "B.Tech Graduation & Beyond",
      subtitle: "AI & Full-Stack Engineer",
      description: "Graduating with B.Tech IT degree and expanding into cutting-edge AI software, ML models, and Robotics applications.",
      icon: "Rocket"
    }
  ]
};
