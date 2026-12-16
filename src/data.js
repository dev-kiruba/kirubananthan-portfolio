export const NAV = [
  { id: 'story', label: 'Story' },
  { id: 'work', label: 'Work' },
  { id: 'systems', label: 'Systems' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const STATS = [
  { key: 'c1', value: '~97%', label: 'request-classification accuracy, GenAI assistant' },
  { key: 'c2', value: '~95%', label: 'correct technician assignment' },
  { key: 'c3', value: '6', label: 'specialised agents on OpenClaw' },
  { key: 'c4', value: '96%', label: 'query time cut with geo-cell indexing' },
]

export const STORY = [
  { n: 1, title: 'Grounded in backend data', text: 'At Sensedge for Hitachi, I built DRF APIs for contract and tender platforms. I also orchestrated Celery and Redis pipelines for ingestion and conflict detection.', tags: ['Django REST', 'SQLAlchemy', 'PostgreSQL', 'Docker'] },
  { n: 2, title: 'Moved into Generative AI', text: 'At Movate for Siemens, I engineered the backend of a GenAI customer assistant on GPT-4o and Claude. It combines multimodal RAG with NLP intent classification.', tags: ['LangChain', 'Pinecone', 'FastAPI', 'Prompt design'] },
  { n: 3, title: 'Agents, with humans in the loop', text: 'I designed a six-agent system on OpenClaw with escalation to human reviewers, SLA policies, JWT and RBAC, plus PostgreSQL traceability logs.', tags: ['Field Service Mgmt', 'Customer Service Automation'] },
]

export const EXPERIENCE = [
  { date: 'SEP 2025 – SEP 2026', title: 'AI Engineer', sub: 'Movate Technologies · Client: Siemens', bullets: ['Built a GenAI assistant backend (Python, FastAPI, GPT-4o, Claude) with ~97% request-classification accuracy', 'Delivered multimodal RAG and intent classification; ~95% correct technician assignment via location matching', 'Designed a six-agent OpenClaw system with human escalation and SLA policies', 'Secured services with JWT and RBAC; added PostgreSQL traceability logs and Redis caching'] },
  { date: 'MAY 2023 – AUG 2025', title: 'Engineer', sub: 'Sensedge Solutions · Client: Hitachi', bullets: ['Created DRF APIs for contract administration and tender platforms', 'Orchestrated Celery and Redis data pipelines for ingestion and conflict detection', 'Consolidated multi-source bid data into a single schema behind REST APIs on SQLAlchemy and PostgreSQL', 'Containerised services with Docker and strengthened data quality with activity logging'] },
  { date: 'APR 2023', title: 'Electronics & Communication Engineering', sub: 'VSVN College (Autonomous)', bullets: ['The engineering foundation behind a move into software and AI systems'] },
]

export const STAGES = ['Chat request', 'Classify', 'Retrieve', 'Match tech', 'Approve']
export const AGENTS = ['A1', 'A2', 'A3', 'A4', 'A5', 'A6']

export const PROJECTS = [
  { date: 'May 2026 – Sep 2026', title: 'Intelligent Service Workforce Management System', tagline: 'A chat-first assistant that takes a request from complaint to the right technician.', bullets: ['Integrated Pinecone retrieval over uploaded images and PDFs to return probable causes and suitable technicians', 'Automated routing that classifies service type and urgency', 'Enforced guardrails through approval gates and JWT-based RBAC'], outcome: 'classification accuracy improved to 97%, with automated matching and human-supervised AI workflows.', tags: ['GPT-4o', 'Claude', 'LangChain', 'Pinecone', 'OpenClaw', 'FastAPI', 'Redis'], art: 'agents', label: 'Agents · 2026' },
  { date: 'Dec 2025 – Apr 2026', title: 'Location-Based Digital Community Platform', tagline: 'A platform anchored to physical places, indexed by geo-cells.', bullets: ['Developed Python APIs and backend modules for location-anchored content', 'Implemented geo-cell tagging and indexing', 'Applied location-privacy principles'], outcome: 'query time cut by 96%, faster discovery and stronger location privacy.', tags: ['Python', 'REST APIs', 'Geolocation', 'Blockchain concepts'], art: 'geo', label: 'Geo-cells · 2026' },
  { date: 'Jun 2023 – Nov 2023', title: 'Enterprise Tender Processing & Data Integration', tagline: 'Many bid sources reconciled into one trustworthy schema.', bullets: ['Standardised dates, numeric fields and bidder names', 'Built a deduplication engine that keeps the latest submissions and flags conflicts', 'Built REST APIs for bid search, conflict resolution, dashboard stats and source monitoring'], outcome: 'duplicate records eliminated, plus better accuracy and conflict tracking.', tags: ['ETL', 'SQLAlchemy', 'PostgreSQL', 'Periodic ingestion'], art: 'integration', label: 'Integration · 2023' },
  { date: 'Dec 2023 – Aug 2024', title: 'Infrastructure Contract Administration System', tagline: 'Catching bids placed against outdated contract amendments.', bullets: ['Extended DRF APIs with amendment revision tracking and filters by project, site and date', 'Engineered a conflict engine with recurring Celery and Redis checks, plus email and dashboard alerts'], outcome: 'outdated bid submissions prevented, with timely automated stakeholder alerts.', tags: ['Django', 'DRF', 'Celery', 'Docker', 'Pytest'], art: 'contracts', label: 'Contracts · 2024' },
]

export const RESULTS = [
  { value: 97, pct: true, label: 'Customer request-classification accuracy', sub: 'Intelligent Service Workforce Management · Siemens' },
  { value: 95, pct: true, label: 'Correct technician assignment through location-based matching', sub: 'Multimodal RAG + NLP intent classification' },
  { value: 96, pct: true, label: 'Reduction in query time from geo-cell tagging and indexing', sub: 'Location-Based Digital Community Platform' },
  { value: 6, pct: false, label: 'Specialised AI agents coordinated on OpenClaw, with human escalation', sub: 'Approval gates · SLA policies · JWT RBAC' },
]

export const SKILLS = [
  { title: 'Generative AI', color: '#2338d6', rows: [['LLMs · GPT-4o, Claude', '2 projects', 100], ['RAG · LangChain, Pinecone', 'multimodal', 75], ['Multi-agent · OpenClaw', '6 agents', 75], ['NLP · intent classification', 'Siemens', 75]] },
  { title: 'Python backends', color: '#dc9b22', rows: [['Python', 'all 4 projects', 100], ['FastAPI', 'AI services', 50], ['Django REST Framework', 'Hitachi', 50], ['PostgreSQL', '3 projects', 100]] },
  { title: 'Pipelines & platform', color: '#4a5a9a', rows: [['Redis · Celery', 'caching, jobs', 75], ['Docker', 'containerised services', 50], ['JWT · RBAC security', 'AI services', 50], ['AWS · CI/CD', 'listed skills', 25]] },
]

export const TICKER = ['PostgreSQL', 'Redis', 'Celery', 'Docker', 'AWS', 'GPT-4o', 'Claude', 'LangChain', 'Pinecone', 'OpenClaw', 'FastAPI', 'Django REST']

export const CONTACT = [
  ['email', 'kirubananthan.grd@gmail.com', 'mailto:kirubananthan.grd@gmail.com'],
  ['phone', '+91 70106 94384', 'tel:+917010694384'],
  ['linkedin', 'in/kirubananthan-ravichandran', 'https://www.linkedin.com/in/kirubananthan-ravichandran'],
  ['location', 'Chennai, India', null],
]
