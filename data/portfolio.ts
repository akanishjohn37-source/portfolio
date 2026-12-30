export interface Project {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  university: string;
  location: string;
  period: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export interface SkillCard {
  name: string;
  icon: "code" | "server" | "database" | "layers" | "cpu" | "terminal" | "cloud" | "globe";
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: "server" | "database" | "layers";
}

export const PROFILE = {
  name: "A K Anish John",
  firstName: "A K ANISH",
  lastName: "JOHN",
  initials: "AKAJ",
  headline: "Software Developer & AI Enthusiast",
  location: "Kottarakkara, Kollam, India",
  email: "akanishjohn7@gmail.com",
  phone: "+91 6282346365",
  github: "https://github.com/akanishjohn37-source",
  linkedin: "https://www.linkedin.com/in/a-k-anish-john-638800324",
  languages: ["English", "Malayalam"],
  shortBio:
    "MCA Graduate & Python Developer at Infopark Kochi crafting scalable Django web applications, secure MySQL architectures, and data-driven backend systems.",
  aboutParagraphs: [
    "I am an MCA Graduate with hands-on enterprise experience as a Python Developer at Infopark Kochi, focused on building clean, reliable, and scalable web applications.",
    "My core strengths include designing secure MySQL architectures, building robust backend services with Django and Django REST Framework, optimizing database queries, and tracking token states across concurrent workflows.",
    "I also bring practical experience implementing functional machine learning pipelines using Pandas, NumPy, and Scikit-learn, and I am seeking an entry-level software engineering role to deliver high-performance, cloud-ready applications.",
  ],
  stats: [
    { value: "3", label: "Industry Roles & Internships" },
    { value: "4+", label: "Full-Stack Projects" },
    { value: "MCA", label: "University of Kerala" },
  ],
};

export const SKILL_CARDS: SkillCard[] = [
  { name: "Python 3.x", icon: "code" },
  { name: "Django", icon: "server" },
  { name: "Django REST", icon: "globe" },
  { name: "MySQL", icon: "database" },
  { name: "SQLite", icon: "database" },
  { name: "JavaScript", icon: "code" },
  { name: "HTML5 & CSS3", icon: "layers" },
  { name: "Bootstrap 5", icon: "layers" },
  { name: "Pandas & NumPy", icon: "cpu" },
  { name: "Scikit-learn", icon: "cpu" },
  { name: "Git & GitHub", icon: "terminal" },
  { name: "AWS Cloud", icon: "cloud" },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "Backend & API Engineering",
    description:
      "Building scalable MVC web services and RESTful APIs with Python, Django, and Django REST Framework with clean modular logic.",
    icon: "server",
  },
  {
    title: "Database Architecture",
    description:
      "Designing normalized MySQL and SQLite schemas, resolving query bottlenecks, and ensuring race-condition-safe parallel transactions.",
    icon: "database",
  },
  {
    title: "Full-Stack & Data Systems",
    description:
      "Developing responsive web interfaces paired with analytical Python pipelines using Pandas, NumPy, and Scikit-learn.",
    icon: "layers",
  },
];

export const PROJECTS: Project[] = [
  {
    title: "AnimaCare",
    subtitle: "HealthTech & Civic Welfare Ecosystem",
    description:
      "A comprehensive, cloud-based public ecosystem tracking application built with structural data mapping and real-time location routing.",
    highlights: [
      "Engineered a full-stack public ecosystem tracking application using structural data mapping.",
      "Built the backend location-routing structure and real-time mapping modules to streamline safe data aggregation.",
    ],
    tech: ["React", "Python", "Django", "JavaScript", "MySQL"],
    githubUrl: "https://github.com/akanishjohn37-source/AnimaCare",
    liveUrl: "https://anima-care-beta.vercel.app",
  },
  {
    title: "Smart Queue Management System",
    subtitle: "Token Allocation & Wait-Time Prediction",
    description:
      "Online token booking and queue prediction platform designed to reduce overcrowding and provide real-time turn updates.",
    highlights: [
      "Developed a token allocation engine automating live tracking and continuous status updating workflows.",
      "Designed transaction and query tables within a relational MySQL layer to ensure parallel user processes operate securely without race conditions.",
    ],
    tech: ["Python", "Django", "JavaScript", "MySQL"],
    githubUrl: "https://github.com/akanishjohn37-source/queue-manager",
    liveUrl: "https://queue-manager-seven.vercel.app",
  },
  {
    title: "Easy Book",
    subtitle: "Digital Library Application",
    description:
      "Full-stack digital library and reading platform featuring structured search indexing, inventory catalogs, and asset management.",
    highlights: [
      "Spearheaded full-stack implementation features supporting search index engines, inventory catalogs, and digital buying assets.",
    ],
    tech: ["Python", "Django", "MySQL", "HTML5", "CSS3"],
    githubUrl: "https://github.com/akanishjohn37-source/EasyBook",
    liveUrl: "https://easybook-library.onrender.com",
  },
  {
    title: "Recommendation System",
    subtitle: "Dynamic Data Filtering Engine",
    description:
      "Category-driven recommendation engine leveraging multidimensional array operations to surface tailored results.",
    highlights: [
      "Built a data filtering tool utilizing multidimensional array properties in Pandas to calculate and yield dynamic results based on feature maps.",
    ],
    tech: ["Python", "Django", "Pandas", "NumPy"],
    githubUrl: "https://github.com/akanishjohn37-source/Movies-Recommendation-",
    liveUrl: "https://movies-recommendation-ml.onrender.com",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Python Developer (Trainee)",
    company: "Altos Technologies",
    location: "Infopark Kochi",
    period: "Apr 2026 – Present",
    current: true,
    bullets: [
      "Developed and optimized scalable backend web services utilizing the Python Django MVC framework.",
      "Designed complex MySQL database schemas, minimizing redundancy and resolving application query performance bottlenecks.",
      "Collaborated across software development cycles, executing smooth feature upgrades, testing protocols, and version tracking through Git workflows.",
    ],
  },
  {
    role: "Intern – Python Development",
    company: "Octal Technologies",
    location: "Adoor",
    period: "Jun 2025 – Jul 2025",
    bullets: [
      "Acquired core machine learning methodologies and developed Python backend APIs to pipe real-world input into analytical software tools.",
      "Contributed to system testing and structural code debugging for clean software execution loops.",
    ],
  },
  {
    role: "Internship Trainee",
    company: "Infodawn",
    location: "Pathanamthitta",
    period: "Jan 2024 – Apr 2024",
    bullets: [
      "Gained industry-standard workflow training centered around structural object-oriented programming (OOP) design patterns during core application cycles.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Mar Thoma Institute of Information Technology",
    university: "University of Kerala",
    location: "Ayur",
    period: "Aug 2024 – Jul 2026",
  },
  {
    degree: "Bachelor of Science, Mathematics & Computer Applications",
    institution: "St. Cyril's College",
    university: "University of Kerala",
    location: "Adoor",
    period: "Jul 2021 – Mar 2024",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Python And Django Framework And HTML 5 Stack Complete Course",
    issuer: "Udemy",
    date: "Oct 2026",
  },
  {
    title: "AWS Fundamentals",
    issuer: "Coursera",
    date: "Jan 2026",
  },
  {
    title: "Web Development Bootcamp",
    issuer: "Udemy",
    date: "Jan 2025",
  },
];
