// ============================================================
// portfolio.ts — Single source of truth for all CV/portfolio data
// ============================================================

export const personal = {
  name: "Hoang Giu Tien Nhat",
  nameShort: "Tien Nhat",
  title: "Software Engineering Student",
  subtitle: "Backend · Full-stack · DevOps",
  location: "Thu Duc, HCMC, Vietnam",
  phone: "(+84) 356-479-916",
  email: "tiennhat.dev@gmail.com",
  github: "https://github.com/HoangGiuTienNhat",
  githubHandle: "HoangGiuTienNhat",
  linkedin: "https://linkedin.com/in/tiennhatdev",
  linkedinHandle: "tiennhatdev",
  // Real avatar photo — place file at public/images/avata.png
  avatarUrl: "/images/avata.png",
};

export const objective = `Result-oriented Software Engineering student specializing in Backend Architecture and DevOps practices. Proficient in developing and deploying scalable, cloud-native applications using AWS and Vercel. Seeking to leverage technical expertise as a Backend, Full-stack, or DevOps Engineer to build high-availability and high-performance systems.`;

export const education = {
  school: "Ho Chi Minh University of Technology (VNU-HCM)",
  degree: "Bachelor of Computer Science",
  period: "Aug 2023 – Oct 2027",
  gpa: "3.4",
};

export interface SkillCategory {
  category: string;
  icon: string;
  items: SkillItem[];
}

export interface SkillItem {
  name: string;
  logo: string; // SVG path, CDN URL, or emoji fallback
}

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    icon: "Code",
    items: [
      { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
      { name: "Go", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original-wordmark.svg" },
      { name: "C++", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
      { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "PHP", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
      { name: "SQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      { name: "HTML/CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    ],
  },
  {
    category: "Frameworks",
    icon: "Layers",
    items: [
      { name: "Spring Boot", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
      { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "React Native", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    ],
  },
  {
    category: "Cloud & Platforms",
    icon: "Cloud",
    items: [
      { name: "AWS EC2", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg" },
      { name: "Fly.io", logo: "https://fly.io/static/images/brand/logo.svg" },
      { name: "Vercel", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
      { name: "Supabase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg" },
    ],
  },
  {
    category: "Tools",
    icon: "Wrench",
    items: [
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
      { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
      { name: "Linux", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "MinIO", logo: "https://min.io/resources/img/logo/MINIO_Bird.png" },
    ],
  },
];

export interface ProjectImage {
  src: string;  // Replace with real screenshot paths inside public/images/
  alt: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  period: string;
  github: string;
  liveUrl?: string;      // Deployed URL if available
  // Main card image — replace with real screenshot in public/images/
  imageUrl: string;
  // Gallery screenshots for detail page — replace with real screenshots
  gallery: ProjectImage[];
  overview: string;     // Short summary for card
  description: string[]; // Bullet points (full detail)
  techTags: string[];
  techStack: {
    backend?: string[];
    frontend?: string[];
    database?: string[];
    cloud?: string[];
    tools?: string[];
  };
  howToRun?: string[]; // Steps to run locally
  highlights: string[]; // 2-3 key highlights for the detail page header
}

export const projects: Project[] = [
  {
    id: "tutorhub",
    title: "TutorHub",
    subtitle: "Academic Mentoring & Recommendation Platform",
    role: "Full-stack Developer",
    period: "Aug 2025 – Feb 2026",
    github: "https://github.com/HoangGiuTienNhat/CNPM",
    liveUrl: "https://cnpm-psi.vercel.app/",
    // Replace with real screenshot: public/images/project-tutorhub.jpg
    imageUrl: "/images/img1.png",
    gallery: [
      { src: "/images/img1.png", alt: "TutorHub dashboard", caption: "Student dashboard — search and explore tutors" },
      { src: "/images/img1.png", alt: "TutorHub scheduling", caption: "Automated scheduling and session management" },
      { src: "/images/img1.png", alt: "TutorHub AI recommendation", caption: "AI-powered personalized study path recommendation" },
    ],
    overview: "A centralized mentoring platform connecting students with tutors, with an AI recommendation engine for personalized study paths.",
    description: [
      "Built a centralized mentoring platform connecting students with tutors, supporting profile management, automated scheduling, and session tracking.",
      "Developed an AI-based recommendation module that analyzes learning goals and historical course data to generate personalized study paths.",
      "Implemented RESTful APIs using Spring Boot with layered architecture (Controller–Service–Repository), JWT authentication, role-based access control, and PostgreSQL database design.",
      "Deployed the React Router frontend on Vercel and Spring Boot backend on AWS EC2; documented and tested APIs with Swagger/OpenAPI.",
    ],
    highlights: [
      "AI-powered study path recommendation engine",
      "JWT auth + RBAC with Spring Boot layered architecture",
      "Deployed on Vercel (frontend) + AWS EC2 (backend)",
    ],
    techTags: ["Spring Boot", "React", "PostgreSQL", "AWS EC2", "Vercel", "JWT", "Swagger"],
    techStack: {
      backend: ["Java", "Spring Boot", "JWT", "Swagger/OpenAPI"],
      frontend: ["React", "React Router"],
      database: ["PostgreSQL"],
      cloud: ["AWS EC2", "Vercel"],
      tools: ["GitHub", "Docker"],
    },
    howToRun: [
      "Clone the repository: `git clone https://github.com/HoangGiuTienNhat/CNPM`",
      "Backend: `cd backend && ./mvnw spring-boot:run`",
      "Frontend: `cd frontend && npm install && npm run dev`",
      "Configure `.env` with your PostgreSQL credentials and JWT secret",
      "API docs available at `http://localhost:8080/swagger-ui.html`",
    ],
  },
  {
    id: "bksharing",
    title: "BK Sharing",
    subtitle: "Academic Document Sharing Platform",
    role: "Backend Developer & UI Designer",
    period: "Sep 2025 – Jan 2026",
    github: "https://github.com/HoangGiuTienNhat/BK_Sharing",
    // Replace with real screenshot: public/images/project-bksharing.jpg
    imageUrl: "/images/img1.png",
    gallery: [
      { src: "/images/img1.png", alt: "BK Sharing homepage", caption: "Document browsing with category filtering" },
      { src: "/images/img1.png", alt: "BK Sharing upload", caption: "Document upload with tagging and metadata" },
      { src: "/images/img1.png", alt: "BK Sharing search", caption: "Full-text search across all documents" },
    ],
    overview: "A platform for students to upload, search, and download academic materials with cloud storage integration via Supabase.",
    description: [
      "Developed a document-sharing platform that enables students to upload, search, browse, and download academic materials.",
      "Designed and implemented RESTful APIs using Spring Boot for document management, user authentication, and metadata handling.",
      "Integrated Supabase cloud storage for secure file uploads and scalable document storage, while designing responsive interfaces in Figma and implementing document search, tagging, and categorized browsing.",
    ],
    highlights: [
      "Supabase cloud storage for secure file management",
      "Full-text search with tagging and category browsing",
      "UI/UX designed in Figma then implemented in code",
    ],
    techTags: ["Spring Boot", "Supabase", "Figma", "REST API", "PostgreSQL"],
    techStack: {
      backend: ["Java", "Spring Boot", "REST API"],
      frontend: ["HTML/CSS", "JavaScript"],
      database: ["PostgreSQL", "Supabase Storage"],
      tools: ["Figma", "GitHub"],
    },
    howToRun: [
      "Clone: `git clone https://github.com/HoangGiuTienNhat/BK_Sharing`",
      "Backend: `cd backend && ./mvnw spring-boot:run`",
      "Set up Supabase project and add credentials to `application.properties`",
      "Frontend: open `frontend/index.html` in browser or use a local server",
    ],
  },
  {
    id: "electrotech",
    title: "ElectroTech",
    subtitle: "B2C E-commerce Platform",
    role: "Full-stack Developer",
    period: "Sep 2025 – Dec 2025",
    github: "https://github.com/HoangGiuTienNhat/techstore",
    // Replace with real screenshot: public/images/project-electrotech.jpg
    imageUrl: "/images/img1.png",
    gallery: [
      { src: "/images/img1.png", alt: "ElectroTech storefront", caption: "Customer-facing storefront with product catalog" },
      { src: "/images/img1.png", alt: "ElectroTech admin dashboard", caption: "Admin dashboard with CRUD management" },
      { src: "/images/img1.png", alt: "ElectroTech product filtering", caption: "Multi-criteria product filtering with pagination" },
    ],
    overview: "A full-stack B2C e-commerce platform for electronic devices, featuring a customer storefront and a comprehensive admin dashboard.",
    description: [
      "Designed and implemented a full-stack B2C e-commerce platform for electronic devices with customer storefront and administrative dashboard.",
      "Built an administrative dashboard enabling CRUD management of core platform data and business configuration, allowing administrators to dynamically update storefront content, branding assets, and organizational information.",
      "Implemented multi-criteria product filtering with server-side pagination to improve product discovery, while securing backend services using JWT authentication, role-based access control, and PDO prepared statements.",
    ],
    highlights: [
      "Dual portal: customer storefront + admin dashboard",
      "Multi-criteria filtering with server-side pagination",
      "JWT auth + RBAC + PDO prepared statements for security",
    ],
    techTags: ["PHP", "MySQL", "JavaScript", "JWT", "PDO", "REST API"],
    techStack: {
      backend: ["PHP", "PDO", "JWT"],
      frontend: ["HTML/CSS", "JavaScript"],
      database: ["MySQL"],
      tools: ["GitHub"],
    },
    howToRun: [
      "Clone: `git clone https://github.com/HoangGiuTienNhat/techstore`",
      "Set up a local PHP server (XAMPP/WAMP) and import the SQL schema",
      "Update `config/database.php` with your MySQL credentials",
      "Open `http://localhost/techstore` in your browser",
      "Admin panel: `http://localhost/techstore/admin`",
    ],
  },
  {
    id: "teleshare",
    title: "TeleShare API",
    subtitle: "Secure File-Sharing Platform for Telegram",
    role: "Backend Developer",
    period: "Sep 2025 – Dec 2025",
    github: "https://github.com/HoangGiuTienNhat/dath-tele",
    // Replace with real screenshot: public/images/project-teleshare.jpg
    imageUrl: "/images/img1.png",
    gallery: [
      { src: "/images/img1.png", alt: "TeleShare API docs", caption: "Swagger/OpenAPI documentation for all endpoints" },
      { src: "/images/img1.png", alt: "TeleShare architecture", caption: "System architecture with MinIO and Telegram Auth" },
      { src: "/images/img1.png", alt: "TeleShare file sharing", caption: "Secure share link generation with expiry policies" },
    ],
    overview: "A Go-based backend for secure file sharing via Telegram, with MinIO object storage, JWT auth, and password-protected expiring links.",
    description: [
      "Built a secure file-sharing backend integrated with Telegram authentication, enabling users to upload files and generate controlled share links through RESTful APIs.",
      "Designed and implemented core backend services in Go, including file upload workflows, metadata management, and share lifecycle operations such as creation, listing, and revocation.",
      "Integrated MinIO object storage for scalable file storage with secure access via JWT-based authentication, password-protected links, and expiration policies; documented APIs using Swagger/OpenAPI.",
    ],
    highlights: [
      "Written in Go — high-performance concurrent backend",
      "MinIO object storage with JWT auth + password-protected links",
      "Telegram Bot API integration for authentication",
    ],
    techTags: ["Go", "MinIO", "Telegram API", "JWT", "REST API", "Swagger"],
    techStack: {
      backend: ["Go", "JWT", "Swagger/OpenAPI"],
      database: ["MinIO (Object Storage)"],
      tools: ["Docker", "Telegram Bot API", "GitHub"],
    },
    howToRun: [
      "Clone: `git clone https://github.com/HoangGiuTienNhat/dath-tele`",
      "Install Go 1.21+ and Docker",
      "Start MinIO with Docker: `docker-compose up -d`",
      "Configure `.env` with Telegram Bot token, MinIO credentials, and JWT secret",
      "Run: `go run main.go`",
      "API docs: `http://localhost:8080/swagger/index.html`",
    ],
  },
];

export const additionalInfo = {
  interests: [
    "DevOps Automation",
    "Cloud Infrastructure",
    "Full-stack Development",
    "Back-end Development",
  ],
  relevantSkills: [
    "Cloud-native Deployment (AWS/Vercel/Fly.io)",
    "System Design",
    "Database Normalization",
    "API Architecture",
    "UI/UX Design",
  ],
};
