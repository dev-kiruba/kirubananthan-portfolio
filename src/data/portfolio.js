export const profile = {
  name: "Kirubananthan Ravichandran",
  title: "Python Full Stack Developer",
  location: "Chennai, India",
  availability: "Immediate Joiner",
  tagline: "Python Full Stack Developer specializing in responsive interfaces and robust backend APIs.",
  bio: "Results-driven Python Full Stack Developer with 1 year of professional experience designing scalable backend architectures and modern user interfaces. Proficient in developing high-performance REST APIs and relational database schemas using FastAPI, PostgreSQL, MySQL, and React.js.",
  about: "I am a Python Full Stack Developer based in Chennai, focused on engineering reliable, full-stack web applications and scalable RESTful services. With an academic background in Electronics and Communication Engineering, I bring strong analytical problem-solving to software architecture.",
  about2: "During my experience at Movate, I worked on full-lifecycle web features, focusing on API performance, data integrity, and frontend-backend connectivity. My core stack centers on FastAPI, Django, PostgreSQL, MySQL, and React.js, prioritizing clean code architecture, modular design, and responsive user experiences. As an immediate joiner, I am prepared to step in and deliver immediate value across development pipelines.",
  phone: "+91 7010694384",
  email: "kirubananthan.grd@gmail.com",
  github: "https://github.com/dev-kiruba",
  linkedin: "https://www.linkedin.com/in/kiruba-ravichandran-56364a266",
  reddit: "https://www.reddit.com/u/Kiruba-2002/s/HC87G1Gf7N"
};

export const skills = {
  languages: ["Python", "JavaScript (ES6+)", "SQL", "HTML5", "CSS3"],
  frontend: ["React.js", "HTML5", "CSS3", "JavaScript"],
  backend: ["FastAPI", "Django", "RESTful APIs", "SQLAlchemy", "Pydantic"],
  databases: ["PostgreSQL", "MySQL"],
  devops: ["Git", "GitHub", "Render", "Vercel", "Netlify"],
  testing: ["PyTest", "Unit Testing", "API Testing", "Postman"],
  tools: ["VS Code", "PyCharm", "Postman"],
  ai: ["ChatGPT", "Claude", "Perplexity", "Gemini"]
};

export const marquee = [
  "Python", "FastAPI", "Django", "React.js", "JavaScript", "PostgreSQL",
  "MySQL", "SQLAlchemy", "Pydantic", "REST APIs", "Git", "GitHub", "PyTest", "Postman"
];

export const experience = {
  company: "Movate",
  role: "Python Full Stack Developer",
  duration: "1 Year",
  responsibilities: [
    "Engineered and maintained RESTful APIs using Python, FastAPI, and Django to serve dynamic frontend client requirements.",
    "Designed normalized relational database schemas in PostgreSQL and MySQL, utilizing SQLAlchemy for ORM modeling and migrations.",
    "Integrated React.js frontend interfaces with backend endpoints, ensuring reliable data validation and asynchronous request handling.",
    "Implemented structured data serialization and request payloads using Pydantic.",
    "Participated in debugging sessions, code refactoring, and query optimizations to reduce response latency across primary endpoints."
  ],
  achievements: [
    "Improved endpoint performance and reduced database query response times through index tuning and query restructuring.",
    "Standardized API contracts using Swagger/OpenAPI documentation, minimizing frontend-backend integration errors."
  ],
  technologies: ["Python", "FastAPI", "Django", "PostgreSQL", "MySQL", "React.js", "REST APIs", "Git", "Postman"]
};

export const projects = [
  {
    name: "JobFlow",
    label: "Job Application Tracker",
    featured: true,
    number: "01",
    description: "A full-stack job application tracking platform designed to help users organize, monitor, and manage their job search workflows with real-time status visibility and analytical reporting.",
    features: ["Centralized dashboard", "Real-time metrics", "Full CRUD workflows", "Responsive UI"],
    built: ["Built the application with Django for backend web development and workflow management.", "Implemented MySQL data storage and relational application data handling.", "Integrated responsive React.js frontend experiences with the Django backend.", "Configured WhiteNoise for static asset serving and Gunicorn for production deployment."],
    tech: ["Python", "Django", "MySQL", "React.js", "WhiteNoise", "Gunicorn"],
    live: "https://jobflow-application-tracker.onrender.com/",
    github: "https://github.com/dev-kiruba/jobflow-application-tracker",
    accent: "cyan",
    image: "/projects/jobflow.png"
  },
  {
    name: "TalentFlow",
    label: "Talent Management Recruiter Platform",
    featured: true,
    number: "02",
    description: "A recruitment workflow platform built to streamline candidate management, job requisitions, and multi-stage hiring pipelines for talent acquisition teams.",
    features: ["Candidate stage tracking", "Job requisitions", "Multi-parameter search", "Recruiter-focused UI"],
    built: ["Architected Django and Django REST Framework services for candidate and requisition management.", "Designed PostgreSQL-backed relational data models for structured recruitment workflows.", "Used Celery and Redis for asynchronous/background processing.", "Containerized the platform with Docker and configured Nginx and Gunicorn for production deployment."],
    tech: ["Python", "Django", "Django REST Framework", "PostgreSQL", "Celery", "Redis", "Docker", "Nginx", "Gunicorn"],
    live: "https://talentflow-frontend-2fo6.onrender.com/",
    github: "https://github.com/dev-kiruba/TalentFlow",
    accent: "violet",
    image: "/projects/talentflow.png"
  },
  {
    name: "Smart Expense",
    label: "Smart Expense & Budget API",
    featured: true,
    number: "03",
    description: "A backend financial management REST API designed to track personal expenditures, categorize transactions, and enforce automated budget thresholds.",
    features: ["Expense & income categories", "Budget thresholds", "Financial summaries", "Swagger documentation"],
    built: ["Built the financial REST API with Python and FastAPI.", "Used Pydantic for request/response validation and SQLAlchemy for database interaction.", "Implemented MySQL-backed expense, category, and budget data handling.", "Added JWT authentication, Passlib + bcrypt credential security, and Uvicorn for API serving."],
    tech: ["Python", "FastAPI", "Pydantic", "SQLAlchemy", "MySQL", "JWT", "Passlib + bcrypt", "Uvicorn"],
    live: "https://github.com/dev-kiruba/smart-expense-budget-api",
    github: "https://github.com/dev-kiruba/smart-expense-budget-api",
    accent: "cyan",
    image: "/projects/smart-expense.png"
  }
];

export const services = [
  { title: "Full-Stack Web Apps", text: "End-to-end web applications translating business workflows into scalable products with FastAPI and React.js.", icon: "layers" },
  { title: "REST API Architecture", text: "Clean, documented and secure RESTful endpoints with Pydantic validation and Swagger/OpenAPI documentation.", icon: "api" },
  { title: "Database Engineering", text: "Normalized PostgreSQL/MySQL schemas, SQLAlchemy relationships and query performance optimization.", icon: "database" },
  { title: "Frontend UI Engineering", text: "Responsive, component-driven interfaces with modern React.js patterns and polished user experiences.", icon: "layout" }
];

export const stats = [
  ["01+", "Year Experience"],
  ["03", "Featured Projects"],
  ["9.53", "CGPA / 10"],
  ["NOW", "Immediate Joiner"]
];
