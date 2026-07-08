export const profile = {
  name: "Ankit Singh Chandrawat",
  role: "Python Full-Stack Developer & AI Engineer",
  tagline: "I build backend systems and AI agents that hold up under real use.",
  location: "Indore, Madhya Pradesh, India",
  email: "achandrawat345@gmail.com",
  phone: "+91 94259 28133",
  github: "https://github.com/ankitsinghchandrawat",
  linkedin: "https://www.linkedin.com/in/ankit-singh-chandrawat",
  resumeNote: "Add your resume PDF to /public/resume.pdf to enable this download.",
  bio: [
    "I'm a final-year B.Tech student in Artificial Intelligence & Data Science at Chameli Devi Group of Institutions, Indore, and currently a Software Developer Intern building production Rails applications for a remote team.",
    "My focus sits at the intersection of backend engineering and applied AI: Django and FastAPI for the systems, LangChain and Gemini for the intelligence layered on top. I like projects with a real user on the other end — a faculty member marking attendance, a farmer deciding when to irrigate — rather than exercises that only run on a slide.",
    "Outside of coursework, I coordinate career-development events for 400+ students at my college, and I'm the registered founder of a small MSME mushroom farm — proof I don't mind operating outside of pure software when a problem is worth solving.",
  ],
  focusAreas: [
    "Backend systems in Python (Django, DRF) and Ruby on Rails",
    "AI agents and LLM integration with LangChain, Gemini and Ollama",
    "Relational data modelling, SQL, and API design",
    "Shipping things that are secure and boring in the right places",
  ],
};

export const skillGroups = [
  {
    label: "Backend",
    skills: ["Python", "Django", "Django REST Framework", "Ruby on Rails", "FastAPI (in progress)", "REST API design"],
  },
  {
    label: "AI & LLM Engineering",
    skills: ["LangChain", "Google Gemini API", "Ollama (local LLMs)", "Prompt & context design", "Agentic workflows", "Computer vision basics"],
  },
  {
    label: "Data & Databases",
    skills: ["SQL", "SQLite", "Relational schema design", "DBMS fundamentals"],
  },
  {
    label: "Cloud & DevOps",
    skills: ["AWS (Athena, S3 basics)", "Git & GitHub", "Environment-based config", "CORS / CSRF hardening"],
  },
  {
    label: "Frontend",
    skills: ["HTML5", "CSS3", "JavaScript", "React (learning)", "Responsive UI"],
  },
  {
    label: "Working style",
    skills: ["Event & team coordination", "Time management", "Technical writing", "Cross-team collaboration"],
  },
];

export const experience = [
  {
    role: "Software Developer Intern",
    org: "KalpYaan Technologies",
    location: "Remote",
    period: "Feb 2026 — Present",
    points: [
      "Build and maintain production web applications using Ruby on Rails.",
      "Debug backend services and tune database queries to improve application performance.",
      "Work directly with a small engineering team to ship scalable features on a real release cadence.",
    ],
  },
  {
    role: "Coordinator, Career & Skills Development Cell",
    org: "Chameli Devi Group of Institutions",
    location: "Indore",
    period: "Dec 2025 — Present",
    points: [
      "One of 50–60 coordinators organizing workshops, training sessions and placement activities for the student body.",
      "Plan and run career-development programs, acting as the communication link between students, faculty and placement teams.",
    ],
  },
  {
    role: "Team Lead, Minor Project — ACADEMIQ",
    org: "Dept. of AI & Data Science, CDGI (RGPV Bhopal)",
    location: "Indore",
    period: "2025 — 2026",
    points: [
      "Led a four-person team building a full-stack academic management platform with an integrated AI assistant.",
      "Owned system architecture, database design and the AI integration layer; coordinated scope and delivery across the team.",
    ],
  },
  {
    role: "Founder",
    org: "Malwa Mushroom Farm (Registered MSME)",
    location: "Indore",
    period: "Ongoing",
    points: [
      "Run a registered small-scale agricultural enterprise alongside my studies — the kind of hands-on operational experience that shaped my interest in agri-tech.",
    ],
  },
];

export const education = [
  {
    degree: "B.Tech, Artificial Intelligence & Data Science",
    school: "Chameli Devi Group of Institutions (CDGI), Indore — affiliated to RGPV, Bhopal",
    period: "Aug 2023 — Jun 2027 (Expected)",
    detail: "CGPA 7.63 through 5th semester · zero active backlogs",
  },
  {
    degree: "Class XII, CBSE (Science — PCM)",
    school: "Jawahar Navodaya Vidyalaya (JNV), Ratlam",
    period: "2023",
    detail: "74.4%",
  },
  {
    degree: "Class X, CBSE",
    school: "Jawahar Navodaya Vidyalaya (JNV), Ratlam",
    period: "2021",
    detail: "88.6%",
  },
];

export const projects = [
  {
    slug: "academiq",
    name: "ACADEMIQ",
    tag: "Full-stack academic platform",
    summary:
      "A role-based student–faculty management system with an AI assistant embedded directly into the academic workflow.",
    problem:
      "Colleges affiliated with state universities like RGPV typically run attendance, assignments and enrolment across disconnected spreadsheets and paper registers — slow to update and hard to audit.",
    solution:
      "A single Django platform covering authentication, attendance, assignments, course enrolment and admin oversight, with a LangChain + Gemini chatbot that answers academic queries in context and falls back to a locally hosted Ollama model if the API is unavailable.",
    contribution:
      "Led the four-person team: designed the database schema and role-based access control, implemented SHA-256 authentication and session security, and built the LangChain/Gemini integration end to end.",
    features: [
      "Role-based dashboards for students, faculty and admins",
      "Attendance tracking with automatic percentage calculation and threshold alerts",
      "Assignment distribution, file submission, and grading workflow",
      "AI chatbot with conversational memory (LangChain + Gemini, Ollama fallback)",
      "SHA-256 password hashing, CSRF protection, and CORS-restricted API access",
    ],
    stack: ["Python", "Django 5.2", "Django REST Framework", "SQLite", "LangChain", "Google Gemini", "Ollama", "HTML/CSS/JS"],
    results: [
      "100 concurrent simulated sessions handled without degradation",
      "~1.8s average dashboard load, ~0.3s average API response",
      "Query optimisation cut average execution time by ~40%",
    ],
    github: "https://github.com/ankitsinghchandrawat",
    live: undefined,
    year: "2025–26",
  },
  {
    slug: "krishimind",
    name: "KrishiMind",
    tag: "Agentic AI Hackathon — Team INNOVATORS",
    summary:
      "An AI-powered smart-agriculture advisory system built in a single high-pressure hackathon sprint, powered by Microsoft Azure.",
    problem:
      "Smallholder farmers rarely have access to data-driven guidance on irrigation timing, pest risk or market pricing — decisions are made on habit rather than current conditions.",
    solution:
      "A working prototype combining a dynamic irrigation planner (Hargreaves ET method against live weather data), computer-vision pest detection, market-price forecasting, and a conversational 'Ask AI' assistant, all in one advisory dashboard.",
    contribution:
      "Built as part of a 6-person team at the Agentic AI Hackathon, organized by SheKunj and JIT Borawan with Microsoft Azure support. Contributed to the crop/irrigation planning logic and the AI query assistant under a tight build window.",
    features: [
      "Crop & irrigation planning using the Hargreaves evapotranspiration method with live weather",
      "Computer-vision-based pest detection",
      "Market forecasting for crop pricing",
      "Natural-language 'Ask AI' assistant for farmer queries",
    ],
    stack: ["Python", "Computer Vision", "Agentic AI workflows", "Microsoft Azure"],
    results: [
      "Delivered a functioning end-to-end prototype within the hackathon time limit",
      "Presented and defended the system live to judges",
    ],
    github: undefined,
    live: undefined,
    year: "Apr 2026",
  },
];

export const certificates = [
  {
    title: "Amazon Athena — Getting Started",
    issuer: "AWS Training & Certification",
    date: "Jan 2026",
    image: "aws",
  },
  {
    title: "Basics of Python",
    issuer: "Infosys Springboard",
    date: "Dec 2025",
    image: "infosys",
  },
  {
    title: "Programming Fundamentals using Python — Part 1",
    issuer: "Infosys Springboard",
    date: "Dec 2025",
    image: "infosys",
  },
  {
    title: "Programming Fundamentals using Python — Part 2",
    issuer: "Infosys Springboard",
    date: "Dec 2025",
    image: "infosys",
  },
  {
    title: "Agentic AI Hackathon — Certificate of Participation",
    issuer: "Azure Developer Community / SheKunj / JIT Borawan",
    date: "Apr 2026",
    image: "hackathon",
  },
];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
