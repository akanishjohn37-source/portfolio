export interface Project {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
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

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: "A K Anish John",
  initials: "AKAJ",
  headline: "Software Developer",
  tagline: "Python · Django · Web Applications",
  location: "Kottarakkara, Kollam, India",
  email: "akanishjohn7@gmail.com",
  phone: "+91 6282346365",
  github: "https://github.com/akanishjohn37-source",
  linkedin: "https://www.linkedin.com/in/a-k-anish-john-638800324",
  languages: ["English", "Malayalam"],
  availability: "Open to Software Engineering Roles",
  summary:
    "MCA Graduate with hands-on enterprise experience as a Python Developer at Infopark Kochi. Experienced in designing secure MySQL architectures, building robust web applications with Django, implementing functional machine learning systems, optimizing backend queries, tracking token states, and managing code logic flows. Seeking an entry-level software engineering role to deliver high-performance microservices and cloud-ready applications.",
};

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
  },
  {
    title: "Show Spotter",
    subtitle: "Event Discovery & Seat Booking",
    description:
      "User-friendly platform for discovering concerts, sports matches, and theater performances with interactive seat selection.",
    highlights: [
      "Designed responsive event discovery and ticket-booking flows for effortless seat selection across live events.",
    ],
    tech: ["HTML5", "CSS3", "JavaScript"],
    githubUrl: "https://github.com/akanishjohn37-source/Show-Spotter",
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

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python 3.x", "SQL", "JavaScript", "HTML5", "CSS3"],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      "Django",
      "Django REST Framework",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Bootstrap 5",
    ],
  },
  {
    category: "Databases & Storage",
    items: ["MySQL", "SQLite"],
  },
  {
    category: "Tools & Cloud",
    items: [
      "Git",
      "GitHub",
      "Visual Studio Code",
      "PyCharm",
      "AWS Cloud Fundamentals",
    ],
  },
];
