export const developerInfo = {
  name: "Mansi Italiya",
  role: "Java Backend Engineer & Architect",
  title: "Java Backend Developer",
  subtitle: "Building scalable, secure and production-ready backend systems with Java and Spring Boot.",
  bio: "Passionate Java Backend Developer specializing in building scalable and secure backend applications using Java, Spring Boot, REST APIs, and relational databases. Experienced in developing production-ready services, implementing JWT authentication, integrating third-party APIs, and deploying applications using Docker and Linux environments. Focused on writing clean, maintainable code and delivering reliable backend solutions.",
  status: "Available for Roles & Architecture Consulting",
  github: "https://github.com/MansiItaliya/",
  linkedin: "https://www.linkedin.com/in/mansiitaliya",
  email: "mansiitaliya001@gmail.com",
  location: "Remote / Worldwide",
  stats: [
    { label: "Years Experience", value: "1+" },
    { label: "Production Services", value: "4+" }
  ]
};

export const aboutData = {
  headline: "Building Reliable, Scalable Java Backend Systems",
  paragraphs: [
    "I'm a Java Backend Developer with hands-on experience designing, developing, and maintaining backend applications using Java 21, Spring Boot, Spring Security, and PostgreSQL. My expertise includes building RESTful APIs, implementing secure authentication and authorization, and integrating third-party services.",
    "Through my professional experience and projects, I've worked on financial management systems, subscription platforms, email and push notification services, social authentication, and AI-powered integrations across web and mobile applications.",
    "I focus on clean architecture, maintainable code, efficient database design, API security, and reliable production deployments. My goal is to develop backend solutions that are secure, scalable, and practical for real-world applications."
  ],
  pillars: [
    {
      title: "Backend Development",
      description: "Building scalable, maintainable Java 21 & Spring Boot core backend services."
    },
    {
      title: "REST API & Performance",
      description: "Designing clean, versioned, high-throughput RESTful APIs with optimized JSON payloads."
    },
    {
      title: "Security Architecture",
      description: "Implementing stateless JWT auth, OAuth2, role-based access control, and password hashing."
    },
    {
      title: "Database Engineering",
      description: "PostgreSQL & MySQL schema design, indexing, transaction management, and ORM optimization."
    },
    {
      title: "Integrations & APIs",
      description: "Integrating Stripe, Apple In-App Purchases, Firebase, AI API, and email providers."
    },
    {
      title: "Cloud & DevOps",
      description: "Dockerizing microservices, Nginx reverse proxying, systemd configuration, and AWS deployments."
    }
  ]
};

export const experienceData = [
  {
    company: " Slash Star",
    position: "Java Backend Engineer",
    duration: "Dec 2025 - Dec 2026",
    location: "Surat, Gujarat (In-Office)",
    responsibilities: [
      "Architected and developed scalable, high-performance backend services using Java, Spring Boot, PostgreSQL, and MySQL.",
      "Implemented payment and subscription ecosystems integrating Stripe, Apple App Store, and Google Play with robust webhook processing and lifecycle management.",
      "Developed AI-powered backend workflows using Claude, Gemini, and OpenAI, implementing asynchronous processing, model fallback, scheduled recovery, and Firebase notifications.",
      "Optimized database queries, background processing, and API performance while ensuring data consistency through idempotency, optimistic locking, and reliable error handling.",
      "Managed production deployments, monitoring, and troubleshooting across Linux/AWS environments using Docker, Nginx, systemd, Git, and SSL."
    ],
    technologies: ["Java 21", "Spring Boot", "Spring Security", "PostgreSQL", "Stripe API", "In App Purchase", "Rest APIs", "OAuth2", "Docker", "AWS", "Firebase", "Nginx", "Linux", "AI Integrations"]
  }
  // {
  //   company: "NextGen Mobility & SaaS",
  //   position: "Backend Developer",
  //   duration: "2021 - 2023",
  //   location: "New York, NY",
  //   responsibilities: [
  //     "Built multi-tenant RESTful APIs for mobile and web applications serving 500k+ active users.",
  //     "Implemented secure JWT authentication with refresh token rotation and Spring Security filter chains.",
  //     "Integrated Firebase Cloud Messaging (FCM) for async push notification delivery with dead-letter queue retries.",
  //     "Maintained Linux server instances, Nginx load balancing, and systemd service management."
  //   ],
  //   technologies: ["Java 17", "Spring Boot", "Spring Data JPA", "MySQL", "Redis", "Firebase", "Nginx", "Linux"]
  // },
  // {
  //   company: "CloudData Solutions",
  //   position: "Junior Java Developer",
  //   duration: "2019 - 2021",
  //   location: "Austin, TX",
  //   responsibilities: [
  //     "Developed backend CRUD services and database migration scripts using Liquibase and Hibernate.",
  //     "Created automated integration test suites using JUnit 5, Testcontainers, and Mockito.",
  //     "Collaborated with frontend engineering teams to define OpenAPI/Swagger API contracts."
  //   ],
  //   technologies: ["Java 11", "Spring Boot", "Hibernate", "PostgreSQL", "JUnit 5", "REST APIs", "Git"]
  // }
];

export const skillsData = {
  backend: [
    { name: "Java 21", icon: "☕" },
    { name: "Spring Boot", icon: "🍃" },
    { name: "Spring Security", icon: "🔒" },
    { name: "REST APIs", icon: "🌐" },
    { name: "JWT", icon: "🔑" },
    { name: "Hibernate / JPA", icon: "🗄️" },
    { name: "Exception Handling & Logging", icon: "🗄️" }
  ],
  database: [
    { name: "PostgreSQL", icon: "🐘" },
    { name: "MySQL", icon: "🐬" },
    { name: "SQL & Indexing", icon: "📊" }
    // { name: "Redis Caching", icon: "⚡" }
  ],
  devops: [
    { name: "AWS (EC2, S3)", icon: "☁️" },
    { name: "Docker & Compose", icon: "🐳" },
    { name: "Linux & Shell", icon: "🐧" },
    { name: "Nginx", icon: "⚙️" },
    { name: "systemd", icon: "🛠️" },
    { name: "Git & GitHub", icon: "🌿" }
  ],
  integrations: [
    { name: "Stripe API & Webhooks", icon: "💳" },
    { name: "Apple In-App Purchases", icon: "🍏" },
    { name: "Google Play Billing", icon: "▶️" },
    { name: "Firebase (FCM)", icon: "🔥" },
    { name: "Social Login", icon: "🔐" },
    { name: "AI APIs", icon: "🤖" },
    { name: "AWS SES & SMTP", icon: "✉️" }
  ]
};

export const projectsData = [
  {
    id: "money-manager",
    title: "Money Manager",
    badge: "Financial SaaS",
    description: "Personal finance management platform handling automated expense tracking, multi-account currency conversion, and recurring subscription billing.",
    problemSolved: "Users needed a secure unified engine to track multi-platform expenses and recurring subscriptions with real-time iOS/Android sync without losing data integrity.",
    features: [
      "Personal finance & category budget tracking",
      "Stateless JWT Authentication with Role-Based Access Control",
      "Automated monthly subscription management",
      "Connect your bank account and sync transactions automatically",
      "Apple App Store In-App Purchase receipt validation",
      "Automated transaction summary email notifications",
      "AI-powered financial insights and spending anomaly alerts"
    ],
    technologies: ["Java 17", "Spring Boot", "Spring Security", "PostgreSQL", "Plaid API", "In App Purchase", "JWT", "OAuth2", "AI API", "AWS SES", "Firebase FCM", "Swagger/OpenAPI"],
    githubUrl: "https://github.com",
    liveUrl: "https://play.google.com/store/apps/details?id=money.budget.planner.tracker",
    highlightColor: "from-cyan-500/20 to-blue-500/20"
  },
  {
    id: "stepper",
    title: "Stepper - Pedometer & Steps",
    badge: "High-Concurrency Social",
    description: "Gamified step-tracking and wellness competition backend supporting Daily step synchronization, group leaderboards, and live notifications.",
    problemSolved: "Resolved high-concurrency database lock contention during daily step sync surges by implementing async leaderboard queues.",
    features: [
      "Custom user challenge creation & invitation management",
      "Group participant management and permissions",
      "Automated daily steps tracking synchronization APIs",
      "Real-time global leaderboard processing and ranking",
      "Firebase Cloud Messaging notifications.",
      "Challenge progress tracking and subscription management."
    ],
    technologies: ["Java 21", "Spring Boot", "Firebase FCM", "PostgreSQL", "Spring Security OAuth2", "Docker", "In App Purchase", "Swagger/OpenAPI"],
    githubUrl: "https://github.com",
    liveUrl: "https://play.google.com/store/apps/details?id=free.step.counter",
    highlightColor: "from-indigo-500/20 to-purple-500/20"
  },
  {
    id: "watchcert-ai",
    title: "WatchCert AI",
    badge: "AI Watch Authentication",
    description: "AI-powered watch identification and authentication backend that turns images into detailed reports, with multi-LLM fallback, async processing, and Stripe/Apple subscriptions.",
    problemSolved: "Identifying and authenticating a watch normally needs an expert. WatchCert turns four images into a structured report, and automatic model fallback keeps results flowing when an AI provider fails.",
    features: [
      "Watch identification from images via a multi-LLM pipeline (Claude, Gemini, OpenAI) with automatic retry and fallback",
      "Async report generation on a dedicated thread pool, with FCM push notifications on completion",
      "Scheduled recovery job re-queues pending reports after restarts using images saved on disk",
      "Stripe and Apple App Store subscriptions and credit packs with idempotent, event-logged webhooks",
      "Google and Apple Sign-In with stateless JWT sessions"
    ],
    technologies: ["Java 21", "Spring Boot", "Spring Security", "JWT", "PostgreSQL", "Claude API", "Gemini API", "OpenAI API", "Stripe", "Apple App Store API", "Firebase FCM"],
    githubUrl: "https://github.com",
    liveUrl: "https://apps.apple.com/us/app/watchpoint-watch-check/id6775457953",
    highlightColor: "from-emerald-500/20 to-teal-500/20"
  }
];

export const architectureData = {
  title: "Backend Architecture Overview",
  subtitle: "Production-proven, layered architecture designed for modularity, security, and scalability.",
  flowSteps: [
    {
      step: "01",
      title: "React Frontend",
      tech: "Single Page App",
      desc: "Serves static HTML/JS/CSS via Nginx and dispatches async REST API fetch calls over HTTPS."
    },
    {
      step: "02",
      title: "REST API Layer",
      tech: "Spring Controllers",
      desc: "Handles HTTP routing, request validation (@Valid), DTO mapping, and response serialization."
    },
    {
      step: "03",
      title: "Spring Security / JWT / OAuth2",
      tech: "Filter Chain",
      desc: "Intercepts requests, validates Bearer JWT tokens, roles, and blocks malicious traffic."
    },
    {
      step: "04",
      title: "Service Layer",
      tech: "Business Logic",
      desc: "Encapsulates transaction boundaries (@Transactional), domain rules, and external service orchestration."
    },
    {
      step: "05",
      title: "Repository Layer",
      tech: "Spring Data JPA / Hibernate",
      desc: "Executes type-safe database queries, manages ORM mapping, and optimizes connection pools."
    },
    {
      step: "06",
      title: "Database Layer",
      tech: "PostgreSQL / MySQL",
      desc: "Stores persistent relational data with strict constraints, indexes, and ACID compliance."
    }
  ]
};

export const productionCapabilities = [
  { title: "Docker Deployment", desc: "Writing multi-stage Dockerfiles for minimal production JVM container footprints.", icon: "🐳" },
  { title: "Linux Server Deployment", desc: "Configuring Ubuntu server environments, SSH security, firewall rules, and directory permissions.", icon: "🐧" },
  { title: "Nginx Reverse Proxy", desc: "Setting up single-domain Nginx proxying for SPA routing, SSL termination, and rate limiting.", icon: "⚡" },
  { title: "SSL / HTTPS Setup", desc: "Configuring Let's Encrypt SSL certificates, TLS 1.3 encryption, and automatic renewal.", icon: "🔒" },
  { title: "AWS Infrastructure", desc: "Deploying production workloads on EC2, S3 static/file storage, and Route53 DNS.", icon: "☁️" },
  { title: "systemd Service Management", desc: "Configuring Linux systemd daemons for automated backend process restart and logging.", icon: "⚙️" }
];
