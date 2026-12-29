// Content for everything the site displays.
// Edit content here — components only handle presentation.
// Contact details, availability and SEO text live in src/config/site.js.
import {
  FaPython, FaJs, FaJava, FaLaravel, FaPhp, FaReact, FaHtml5, FaCss3Alt,
  FaBootstrap, FaFigma, FaDatabase, FaEye, FaFilePdf, FaGitAlt, FaGithub,
  FaCogs, FaLinux, FaCloud, FaRobot, FaBrain, FaCode, FaBug, FaVial,
  FaCheckDouble, FaPalette,
} from "react-icons/fa";
import {
  SiStreamlit, SiFlask, SiFastapi, SiDocker, SiAmazonwebservices, SiOpenai,
  SiNodedotjs,
} from "react-icons/si";
import { site } from "../config/site";

export { mailtoLink, whatsappLink } from "../config/site";

export const profile = {
  ...site,
  roles: ["Software Developer", "Python & Full Stack Developer"],
  heroDescription:
    "I build scalable web applications, automate complex document workflows, and turn ideas into dependable, real-world software.",
  aboutDescription:
    "A passionate learner, constantly exploring better ways to solve problems with code. I enjoy turning messy, manual processes into clean, automated systems — and building interfaces that make them a pleasure to use.",
  tagline: "Building solutions, learning every day, and turning ideas into real-world applications.",
  quote: "Turning ideas into real-world solutions through code.",
  dob: "September 24, 2004",
  education: "B.E. Computer Science",
  company: "NuWare Systems",
  resume: "/Kannan_Resume.pdf",
  resumeFileName: "Kannan_Resume.pdf",
};

// Page order. The navbar, command palette and the "01 //" section numbers
// all follow this list.
export const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

// "01", "02", … based on the order above (home is 00).
export const sectionNumber = (id) =>
  String(Math.max(sections.findIndex((s) => s.id === id), 0)).padStart(2, "0");

export const stats = [
  { value: "B.E CSE", label: "Education", tone: "teal" },
  { value: "1+ Years", label: "Experience", tone: "sky" },
  { value: "Always", label: "Learning", tone: "violet" },
  { value: "Goal", label: "Build impactful products", tone: "amber" },
];

// One entry per role, newest first.
export const experiences = [
  {
    company: "NuWare Systems LLP",
    role: "Associate Software Engineer",
    type: "Full-time",
    location: "Bangalore, India",
    period: "Jul 2026 — Present",
    current: true,
    path: "/work/appeals-grievances",
    summary:
      "Handling application development for a multi-tenant Appeals & Grievances platform that health plans use to take cases from intake to resolution within regulatory deadlines. Recognized by senior leadership for outstanding contributions, following positive client feedback on the project.",
    contributions: [
      {
        title: "Case APIs & Automated Intake",
        text: "Built REST APIs for intake, case details, documents, determinations, queues and reporting. Low-confidence intake and possible duplicates go to separate review queues.",
      },
      {
        title: "Queue Routing & Clinical Review",
        text: "Routed cases to work queues by line of business and case type, with supervisor reassignment, clinical review and external review tracking for escalated cases.",
      },
      {
        title: "Letters & Deadline Tracking",
        text: "Generated PDF letters from configurable templates, and added deadline rules, dashboards, reporting and bottleneck views that show where work builds up.",
      },
      {
        title: "Access Control & Audit",
        text: "Built role-based access with users, roles and permissions, data isolation between organizations, Microsoft Entra ID (Azure AD) single sign-on and full audit logs.",
      },
      {
        title: "Database & Testing",
        text: "Managed database schema changes with Alembic migrations and seed scripts, and wrote automated tests with Pytest.",
      },
    ],
    tech: [
      "Python", "FastAPI", "SQLAlchemy", "Alembic", "SQL Server", "React.js",
      "TypeScript", "Tailwind CSS", "Azure Blob Storage", "Entra ID SSO", "JWT", "Pytest",
    ],
  },
  {
    company: "NuWare Systems LLP",
    role: "Software Developer Trainee",
    type: "Full-time",
    location: "Bangalore, India",
    period: "Oct 2025 — Jun 2026",
    path: "/work/enterprise-solutions",
    summary:
      "Core developer driving full-stack automation, document intelligence, and platform enhancements across production insurance claims processing and healthcare quality analytics applications.",
    contributions: [
      {
        title: "End-to-End Claims Processing",
        text: "Developed and enhanced automated extraction and verification pipelines for insurance claim documents, covering file loading, PDF splitting, validation, and SQL Server storage.",
      },
      {
        title: "Extraction Version Tracking",
        text: "Independently built a version-tracking tool that manages extraction versions, prevents duplicate processing, and keeps a complete audit history.",
      },
      {
        title: "Claim Verification UI",
        text: "Built full-stack verification functionality allowing operators to inspect source documents alongside extracted data, manage claim queues, edit field values, and update service lines.",
      },
      {
        title: "Document OCR & Automation",
        text: "Integrated AWS Textract with Tesseract OCR as fallback, engineered split-file origin mapping for traceability, and automated file movement and CSV exports.",
      },
      {
        title: "RAT — Dynamic Quality Measures & Enterprise Application",
        text: "Developed a configuration-driven Quality Measures section supporting multiple measures and services, improved Coder Dashboard and Coder Review queries, enhanced Member Chart fields, organized audit logging, and supported deployments.",
      },
    ],
    tech: [
      "Python", "React.js", "Streamlit", "Flask", "AWS Textract",
      "SQL Server", "Tesseract OCR", "Node.js", "Docker", "Git",
    ],
  },
];

export const skillCategories = [
  {
    key: "languages",
    label: "Languages & Backend",
    skills: [
      { label: "Python", icon: FaPython },
      { label: "Flask", icon: SiFlask },
      { label: "FastAPI", icon: SiFastapi },
      { label: "Streamlit", icon: SiStreamlit },
      { label: "Node.js", icon: SiNodedotjs },
      { label: "JavaScript", icon: FaJs },
      { label: "Java", icon: FaJava },
      { label: "Laravel", icon: FaLaravel },
      { label: "PHP", icon: FaPhp },
    ],
  },
  {
    key: "frontend",
    label: "Frontend & UI",
    skills: [
      { label: "React.js", icon: FaReact },
      { label: "HTML5", icon: FaHtml5 },
      { label: "CSS3", icon: FaCss3Alt },
      { label: "Tailwind CSS", icon: FaPalette },
      { label: "Bootstrap", icon: FaBootstrap },
      { label: "Figma", icon: FaFigma },
    ],
  },
  {
    key: "data-ocr",
    label: "Databases & OCR",
    skills: [
      { label: "SQL Server", icon: FaDatabase },
      { label: "MySQL", icon: FaDatabase },
      { label: "AWS Textract", icon: SiAmazonwebservices },
      { label: "Tesseract OCR", icon: FaEye },
      { label: "PDF & Doc Processing", icon: FaFilePdf },
    ],
  },
  {
    key: "devops",
    label: "Cloud & DevOps",
    skills: [
      { label: "Docker", icon: SiDocker },
      { label: "AWS", icon: SiAmazonwebservices },
      { label: "Git", icon: FaGitAlt },
      { label: "GitHub Actions", icon: FaGithub },
      { label: "CI / CD", icon: FaCogs },
      { label: "Linux", icon: FaLinux },
      { label: "Netlify", icon: FaCloud },
    ],
  },
  {
    key: "ai-tools",
    label: "AI & Tools",
    skills: [
      { label: "Google Antigravity", icon: FaRobot },
      { label: "AI Code Generation", icon: FaBrain },
      { label: "Claude & ChatGPT", icon: SiOpenai },
      { label: "VS Code", icon: FaCode },
    ],
  },
  {
    key: "testing",
    label: "Testing & QA",
    skills: [
      { label: "Manual Testing", icon: FaBug },
      { label: "Functional Testing", icon: FaVial },
      { label: "QA Coordination", icon: FaCheckDouble },
    ],
  },
];

export const projectCategories = ["All", "Data & Automation", "Web Apps"];

// Case studies. Each card shows: problem → solution → result, tech tags, and
// Live demo / GitHub buttons (a button is hidden when its link is missing).
// `workProject: true` marks work done for an employer: keep those descriptions
// general (no client names, internal tool names, code or screenshots).
// TODO: replace qualitative results with real numbers wherever you have them
// (hours saved per week, documents processed per day, etc.).
export const projects = [
  {
    title: "Appeals & Grievances",
    category: "Web Apps",
    fileName: "appeals_grievances.md",
    workProject: true,
    problem:
      "Health plans must resolve member and provider appeals and grievances within regulatory deadlines, with many people involved in each case.",
    solution:
      "A multi-tenant web application with one workflow for automated intake, queue routing, clinical review, decisions and PDF letters, plus role-based access and data isolation between organizations.",
    result:
      "Delivered to production, with positive feedback from client leadership. Deadline tracking and dashboards show where work builds up, and every case change is audited.",
    workflow: ["Intake", "Route", "Assign", "Review", "Decide", "Letter", "Close"],
    tags: ["Python", "FastAPI", "SQL Server", "React", "TypeScript", "Azure Blob Storage"],
  },
  {
    title: "Claim Processing, Extraction & Verification",
    category: "Data & Automation",
    fileName: "claims_automation.md",
    workProject: true,
    problem:
      "Staff were typing data from large volumes of scanned claim forms (PDF/TIFF) into a database by hand.",
    solution:
      "An OCR pipeline that splits incoming PDFs, extracts fields with AWS Textract (Tesseract as fallback), validates them and stores them in SQL Server, plus a review screen that shows each source page beside its extracted data.",
    result:
      "Manual data entry replaced by an extract → validate → review flow, with version tracking that stops duplicate processing and every record traceable to its source page.",
    workflow: ["PDF in", "Split", "OCR", "Validate", "Database", "Review", "Export"],
    tags: ["Python", "Flask", "Streamlit", "AWS Textract", "Tesseract OCR", "SQL Server"],
  },
  {
    title: "RAT — Dynamic Quality Measures & Enterprise Application",
    category: "Web Apps",
    fileName: "rat_quality_measures.md",
    workProject: true,
    problem:
      "Adding each new quality measure or service meant repeated hard-coded development.",
    solution:
      "A dynamic, configuration-driven Quality Measures section supporting multiple measures and services, plus faster Coder Dashboard and Coder Review queries, new Member Chart fields and better organized audit logs.",
    result:
      "Easier to maintain and extend through configuration, with better application performance and usability.",
    tags: ["React", "Python", "SQL", "API Integration"],
  },
  {
    title: "CO-PO Attainment Tracking Tool",
    category: "Web Apps",
    fileName: "co_po_attainment.md",
    problem:
      "Faculty calculated course and programme outcome attainment for accreditation by hand in spreadsheets: slow and error-prone.",
    solution:
      "A web application that computes CO–PO attainment from assessment data and generates accreditation-ready reports.",
    result:
      "Cut manual report preparation by over 80% and received an institutional award (2024–25).",
    tags: ["Laravel", "MySQL", "Reporting", "Automation"],
  },
  {
    title: "Invoice Management System",
    category: "Web Apps",
    fileName: "invoice_management.md",
    problem:
      "Writing GST invoices manually and tracking payments from memory led to billing mistakes and late payments.",
    solution:
      "A billing app to create, manage and track GST-compliant invoices, with automated payment reminders and financial reports.",
    result: "More accurate billing, with reminders and reports generated automatically.",
    tags: ["Laravel", "Tailwind CSS", "MySQL", "GST Invoicing"],
    githubLink: "https://github.com/Kannan-24/ims",
  },
  {
    title: "Automated Transport Management System",
    category: "Web Apps",
    fileName: "atms.md",
    problem:
      "Campus bus attendance and routes were tracked manually, causing errors and giving staff little visibility.",
    solution: "A web platform with live bus tracking, attendance monitoring and automated reports.",
    result: "Fewer manual errors and real-time visibility of the transport fleet.",
    tags: ["Laravel", "Tailwind CSS", "MySQL", "Live Tracking"],
    githubLink: "https://github.com/Kannan-24/atms",
  },
];

export const marquee = [
  "Python", "React", "Flask", "FastAPI", "AWS Textract", "SQL Server",
  "Node.js", "Docker", "Tesseract OCR", "Streamlit", "Laravel", "Git",
];
