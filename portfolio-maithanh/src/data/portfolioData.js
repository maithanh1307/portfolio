import avatar from "../assets/avatar.jpg";

export const personalInfo = {
  name: "Nguyen Tran Mai Thanh",
  shortName: "Mai Thanh",
  roles: [
    "Full-Stack Developer",
    "Business Analyst (BA)",
    "Software Tester (QA/QC)",
  ],
  location: "Ho Chi Minh City, Vietnam",
  avatar,
  email: "maithanhnguyentran132004@gmail.com",
  phone: "0901357790",
  github: "https://github.com/maithanh1307",
  linkedin: "https://www.linkedin.com/in/mai-thanh-nguyễn-trần-ba8910391",
  university: "Ton Duc Thang University",
  degree: "Bachelor of Software Engineering (Sep 2022 - Sep 2026)",
  english: "Aptis General (B2)",
  tagline:
    "Software Engineering graduate bridging robust full-stack development, structured business analysis, and thorough quality assurance.",
};

export const pillars = [
  {
    title: "Backend & Full-Stack",
    desc: "Building scalable REST APIs, microservices with Spring Boot & Kafka, and responsive React / TypeScript web applications.",
    icon: "Code2",
  },
  {
    title: "Business Analysis (BA)",
    desc: "Translating business workflows into clear User Stories, functional requirements, Usecase diagrams, and technical documentation.",
    icon: "ClipboardList",
  },
  {
    title: "Software Testing (QA / QC)",
    desc: "Designing detailed Test Cases, performing functional testing, bug verification, and root-cause troubleshooting.",
    icon: "ShieldCheck",
  },
];

export const experiences = [
  {
    role: "Full-Stack Developer Intern (Part-time)",
    company: "NAB Innovation Centre Vietnam",
    location: "Ho Chi Minh City",
    period: "Jul 2026 - Sep 2026",
    highlights: [
      "Developed and integrated application features using Java and JavaScript in an Agile/Scrum environment.",
      "Participated in requirement understanding, functional validation, code reviews, and issue resolution.",
      "Leveraged AI coding tools for code generation, debugging, and test preparation while critically refining outputs for quality.",
    ],
    tags: ["Java", "JavaScript", "Agile/Scrum", "Code Review", "AI Tools"],
  },
  {
    role: "Full-Stack Developer Collaborator (Full-time)",
    company: "IDTEK",
    location: "Ho Chi Minh City",
    period: "Dec 2025 - May 2026",
    highlights: [
      "Built frontend features and reusable UI components for a Real Estate CRM using React and TypeScript.",
      "Developed backend REST APIs using .NET and Entity Framework (Database-First), including the Sales Phase module.",
      "Analyzed business workflows, clarified technical requirements, investigated bugs, and validated feature stability.",
    ],
    tags: ["React", "TypeScript", ".NET", "Entity Framework", "SQL Server", "CRM", "AI Tools"],
  },
];

export const projects = [
  {
    title: "E-commerce Shop (Microservices)",
    period: "Sep 2026 - Oct 2026",
    role: "Backend Developer",
    teamSize: "1",
    category: "Backend",
    description:
      "Designed and developed a microservices-based e-commerce backend supporting products, inventory, cart, orders, payments, promotions, and reviews. Implemented OpenFeign, Eureka, API Gateway, Apache Kafka for event-driven communication, and Redis caching.",
    tech: ["Java", "Spring Boot", "Spring Cloud", "Kafka", "Redis", "MySQL"],
    repo: "https://github.com/maithanh1307/E-commerce",
    demo: null,
    docs: {
      diagram:
        "https://drive.google.com/file/d/1rcKd7Vr5UdpVT5ApR-Ni3dUjP2b9KOmu/view?usp=sharing",
    },
  },
  {
    title: "Student Task Manager (NAB WeCamp)",
    period: "Aug 2026 - Sep 2026",
    role: "Frontend Developer & BA/QA Docs",
    teamSize: "7",
    category: "Full-Stack / BA",
    description:
      "Web application developed during WeCamp Training Program at NAB Innovation Centre Vietnam to help students manage courses, assignments, priorities, and deadlines. Authored User Stories and Test Cases alongside frontend delivery.",
    tech: ["ReactJS", "Vite", "Node.js", "Express.js", "MySQL"],
    repo: "https://github.com/Sammiele224/student-task-manager",
    demo: null,
    docs: {
      userStories:
        "https://docs.google.com/document/d/1WX2hOiK3vMtB_sK76Zky6nPHmGg5B6qp/edit?usp=sharing&ouid=107037862397254553015&rtpof=true&sd=true",
      testCases:
        "https://docs.google.com/spreadsheets/d/1v3I3KjAD0UhfURVaF84mvjtDQ1XBNCBn/edit?usp=sharing&ouid=107037862397254553015&rtpof=true&sd=true",
    },
  },
  {
    title: "Mofu (Flashcard Application)",
    period: "Jan 2026 - Jun 2026",
    role: "Full-Stack Developer",
    teamSize: "2",
    category: "Mobile / AI",
    description:
      "An AI-powered English vocabulary learning application developed as a graduation thesis project, using flashcards and spaced repetition (FSRS) to help users memorize vocabulary effectively. Developed features including flashcard management, study sessions, learning progress tracking, gamification, and an AI chatbot for personalized learning support.",
    tech: ["Flutter", "Dart", "Firebase", "AI Agent"],
    repo: "https://github.com/rstzsy/FlashCardApp",
    demo: null,
    docs: null,
  },
  {
    title: "SkillForge (AI IELTS Platform)",
    period: "Sep 2025 - Dec 2025",
    role: "Full-Stack Developer",
    teamSize: "2",
    category: "Full-Stack / AI",
    description:
      "Online learning platform that analyzes learners' weaknesses and generates personalized IELTS study roadmaps. Integrated Gemini AI for speaking assessments covering pronunciation, fluency, and accuracy with progress tracking.",
    tech: ["ReactJS", "Tailwind CSS", "Python", "Node.js", "Firebase", "AI Agent"],
    repo: "https://github.com/rstzsy/SkillForge",
    demo: "https://skill-94f02.web.app/",
    docs: {
      diagram:
        "https://drive.google.com/file/d/1ZrKurxR68YT5iUybowkiOQfkVQ62Q3NK/view?usp=sharing",
    },
  },
];

export const skillGroups = [
  {
    title: "Languages & Frameworks",
    items: ["Java", "Spring Boot", "Spring Cloud", "React", "TypeScript", "JavaScript", "Python", ".NET", "Node.js", "Flutter"],
  },
  {
    title: "Database, Messaging & Tools",
    items: ["MySQL", "SQL Server", "Redis", "Apache Kafka", "Firebase", "Docker", "Git/GitHub", "Postman", "Figma", "Swagger"],
  },
  {
    title: "Business Analysis & Testing",
    items: [
      "Requirement Analysis",
      "Functional Analysis",
      "Business Process Analysis",
      "Functional Testing",
      "Test Cases",
      "User Stories",
      "Troubleshooting",
      "Agile/Scrum",
      "draw.io",
      "Microsoft Office"
    ],
  },
];