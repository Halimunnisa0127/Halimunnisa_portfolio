import AdminLogin from "../assets/Admin_login.png";



export const Bio = {
  name: "Halimunnisa Shaik",
  roles: [
    "MERN Stack Developer",
    "Full-Stack Developer",
    "Software Engineer",
    "Frontend Developer",
    "Backend Developer",
  ],
  description:
    "MERN Stack Developer with 1+ year of professional experience, designing and delivering scalable, high-performance web applications using React.js, TypeScript, Node.js, Express.js, and MongoDB. Delivers REST APIs, role-based access control (RBAC), multi-level approval workflows, inventory and financial tracking, and third-party integrations. Built deployment automation and AI-powered platforms using Docker, Redis, and LLM APIs.",

  resume:"https://drive.google.com/file/d/1KCWa8kWtZvt54rHahZw-_3ResDtjgT2e/view?usp=drive_link",
  linkedin: "https://www.linkedin.com/in/halimunnisa-shaik-dev",
  github: "https://github.com/Halimunnisa0127",
  Github: "https://github.com/Halimunnisa0127",
  email: "halimunnisashaik.dev@gmail.com",
  phone: "+91 9014010991",
};

export const skills = [
  {
    id: "languages",
    title: "Languages",
    filterLabel: "LANGUAGES",
    code: "CORE_LANGUAGES",
    icon: "code",
    description: "Core programming, markup, and styling languages.",
    status: "Production & Projects",
    skills: [
      {
        name: "JavaScript (ES6+)",
        tag: "Core",
        detail: "Modern ES6+, async patterns & web foundations",
      },
      {
        name: "TypeScript",
        tag: "Web Apps",
        detail: "Scalable typed React & Next.js applications",
      },
      {
        name: "HTML5",
        tag: "Markup",
        detail: "Semantic & accessible document structure",
      },
      {
        name: "CSS3",
        tag: "Styling",
        detail: "Responsive layouts, Flexbox, Grid & animations",
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    filterLabel: "FRONTEND",
    code: "CLIENT_APPS",
    icon: "layout",
    description: "Single-page interfaces, state persistence, and responsive UI.",
    status: "Production & Projects",
    skills: [
      {
        name: "React.js",
        tag: "Production",
        detail: "Lazy loading, hooks & modular UI views",
      },
      {
        name: "Next.js",
        tag: "Framework",
        detail: "React full-stack & SSR web framework",
      },
      {
        name: "Redux Toolkit",
        tag: "Production",
        detail: "Cart state, optimistic UI & multi-step workflows",
      },
      {
        name: "Tailwind CSS",
        tag: "Styling",
        detail: "Utility-first responsive design systems",
      },
      {
        name: "Vite",
        tag: "Build Tool",
        detail: "Fast HMR dev server & optimized bundling",
      },
      {
        name: "Bootstrap & Material UI",
        tag: "UI",
        detail: "Responsive grids & component libraries",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    filterLabel: "BACKEND",
    code: "SERVER_RUNTIME",
    icon: "server",
    description: "REST APIs, role-based access control, and webhook pipelines.",
    status: "Production & Projects",
    skills: [
      {
        name: "Node.js",
        tag: "Production",
        detail: "Backend services & asynchronous workers",
      },
      {
        name: "Express.js",
        tag: "Production",
        detail: "JWT, RBAC, bcrypt & Helmet security",
      },
      {
        name: "REST API Development",
        tag: "APIs",
        detail: "Validation, CORS & HMAC signature verification",
      },
      {
        name: "Webhooks",
        tag: "Integrations",
        detail: "GitHub build triggers & WhatsApp sync",
      },
    ],
  },
  {
    id: "databases",
    title: "Databases & Caching",
    filterLabel: "DATABASES & CACHING",
    code: "DATA_CACHING",
    icon: "database",
    description: "Document storage, relational schemas, and asynchronous queues.",
    status: "Production & Projects",
    skills: [
      {
        name: "MongoDB",
        tag: "Production",
        detail: "Data models, aggregations & ObjectId validation",
      },
      {
        name: "MySQL",
        tag: "Relational",
        detail: "Normalized schemas, joins & SQL queries",
      },
      {
        name: "Redis",
        tag: "Caching",
        detail: "Caching & BullMQ async build queues",
      },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Cloud",
    filterLabel: "DEVOPS & CLOUD",
    code: "INFRA_CLOUD",
    icon: "cloud",
    description: "Containerized builds, deployment pipelines, and cloud hosting.",
    status: "Production & Projects",
    skills: [
      {
        name: "Docker",
        tag: "Containers",
        detail: "Non-root builds, 512 MB / 1 vCPU resource caps",
      },
      {
        name: "CI/CD (GitHub Actions & Jenkins)",
        tag: "Automation",
        detail: "Automated GitHub-to-prod pipelines & rollbacks",
      },
      {
        name: "AWS (EC2, S3)",
        tag: "Cloud",
        detail: "Compute instances & object storage",
      },
      {
        name: "Linux",
        tag: "OS",
        detail: "Server administration & container runtime host",
      },
      {
        name: "Vercel & Render",
        tag: "Hosting",
        detail: "Production frontend & API deployments",
      },
    ],
  },
  {
    id: "tools",
    title: "Testing and Tools",
    filterLabel: "TESTING AND TOOLS",
    code: "QUALITY_WORKFLOW",
    icon: "wrench",
    description: "Automated testing, API inspection, and source control.",
    status: "Production & Projects",
    skills: [
      {
        name: "Jest",
        tag: "Testing",
        detail: "Unit & integration test runner",
      },
      {
        name: "Postman",
        tag: "API Tools",
        detail: "REST API request testing & verification",
      },
      {
        name: "Git",
        tag: "VCS",
        detail: "Branching & source version control",
      },
      {
        name: "GitHub",
        tag: "Platform",
        detail: "Repositories, PRs & webhook pipelines",
      },
      {
        name: "VS Code",
        tag: "IDE",
        detail: "Primary development & debugging workspace",
      },
    ],
  },
];


export const experiences = [
  {
    id: 0,
    role: "Junior Full Stack Developer (MERN)",
    company: "B Cube Infotech",
    location: "Hyderabad",
    date: "Nov 2025 - Present",
    isCurrent: true,
    summary:
      "Designing and delivering scalable, full-stack production web applications with multi-level approval workflows, role-based access control, inventory & financial tracking, and third-party webhook integrations.",
    skills: [
      "React.js",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Webhooks",
    ],
    projects: [
      {
        title: "Interior Design Management System",
        client: "Client: Blum",
        tech: [
          "React.js",
          "Redux Toolkit",
          "Node.js",
          "Express.js",
          "MongoDB",
          "REST APIs",
        ],
        highlights: [
          "Addressed fragmented coordination of appointments, site measurements, material estimates, and project approvals.",
          "Connected customers, project managers, workers, business owners, and store staff through one controlled workflow.",
          "Developed appointment, project assignment, room-wise measurement, estimation, and inventory modules.",
          "Delivered an end-to-end workflow from customer appointment to packing and installation handoff.",
          "Centralised project information, giving teams a structured process for planning, budgeting, and approvals.",
          "Implemented a 3-party approval chain covering customer, project manager, and business owner.",
        ],
      },
      {
        title: "Solar Energy Management Application",
        client: "Client: Venus Infra Services",
        tech: [
          "React.js",
          "Redux Toolkit",
          "Node.js",
          "Express.js",
          "MongoDB",
          "Webhooks",
        ],
        highlights: [
          "Addressed manual material requests, approval delays, and limited visibility of stock and expenses.",
          "Coordinated approvals across multiple roles while keeping stock balances updated on every dispatch.",
          "Built material request, inventory, financial dashboard, and WhatsApp webhook modules.",
          "Unified requests, stock, finances, and customer communication in a single application.",
          "Improved visibility of stock and spending and reduced switching between communication channels.",
          "Implemented a 3-level approval process, 4 expense categories, and monthly and yearly financial views.",
        ],
      },
    ],
  },
];

export const certifications = [
  {
    id: 0,
    title: "Full Stack MERN Development with AWS and DevOps",
    issuer: "Devgnan Technologies",
    date: "Dec 2024 - Aug 2025",
    category: "Full-Stack & Cloud",
    highlights: [
      "End-to-end MERN stack architecture, REST APIs, authentication, and state management.",
      "Containerization, CI/CD pipelines, and cloud deployment workflows on AWS (EC2, S3).",
    ],
  },
  {
    id: 1,
    title: "Generative AI",
    issuer: "GUVI / IIT Madras",
    date: "Oct 2024",
    category: "Artificial Intelligence",
    highlights: [
      "LLM fundamentals, prompt engineering, and building AI-assisted application workflows.",
    ],
  },
  {
    id: 2,
    title: "JavaScript Foundations",
    issuer: "LinkedIn Learning",
    date: "Aug 2024",
    category: "Programming",
    highlights: [
      "Core ES6+ JavaScript concepts, asynchronous programming, and DOM fundamentals.",
    ],
  },
];

export const education = [
  {
    id: 0,
    img: "https://collegesamachar.com/uploads/colleges/logo/1649073603aboutdnrlogo.jpg",
    school: "Dantuluri Narayana Raju PG College ,Bhimavaram",
    date: "Nov 2022 - July 2024",
    CGPA: "8.79",
    desc: "I completed my Master of Computer Applications (MCA) with 8.79 CGPA from Dantuluri Narayana Raju PG College, Bhimavaram (Nov 2022 – July 2024). Strong foundation in software development, programming, and problem-solving, with hands-on experience in building web applications.",
    degree: "Master of Computer Applications (MCA)",
  },
  {
    id: 1,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMQ21rHGvOu-yzUdeoccNKdkqsip-gB91qqQ&s",
    school: "K.G.R.L. College,Bhimavaram ",
    date: "July 2019 - Jun 2022",
    CGPA: "8.99",
    desc: "I completed my Bachelor of Science (Mathematics, Physics, Chemistry) with 8.99 CGPA from K.G.R.L. College, Bhimavaram .",
    degree: "Bachelor of Science (Mathematics, Physics, Chemistry)",
  },
  {
    id: 2,
    img: "https://media.licdn.com/dms/image/v2/C4D0BAQGwTitTne0PuA/company-logo_200_200/company-logo_200_200/0/1647509061924?e=2147483647&v=beta&t=U0TMVPse-zVIiMOC6JjnUGo5Gg_IayhncoO46tdTO-A",
    school: "S.V.S.S Government - Junior College, Attili",
    date: "July 2017 - Mar 2019",
    CGPA: "7.82",
    desc: "I completed my Intermediate (MPC) with 7.82 CGPA from  S.V.S.S. Govt Junior College, Attili.",
    degree: "Intermediate (Mathematics, Physics, Chemistry)",
  },
  {
    id: 3,
    img: "https://www.clipartmax.com/png/middle/293-2935130_commissioner-of-school-education-government-of-andhara-government-of-andhra-pradesh-logo.png",
    school: "Zilla Parishad High School (ZPHS),Aravalli",
    date: "Jun 2016 - Mar 2017",
    CGPA: "8.7",
    desc: "I completed my Class 10 education at Zilla Parishad High School (ZPHS), Aravalli with a CGPA of 8.7.",
    degree: "SSC",
  }
];

export const projects = [
  {
    id: 1,
    title: "DeployX — GitHub-to-Production Platform",
    date: "July 2026",
    description:
      "DeployX is a Vercel-inspired MERN deployment platform that automates GitHub-based deployments using Webhooks, BullMQ, Redis, and non-root Docker builds. It provides 512 MB RAM / 1 vCPU build limits, live logs, artifact serving, custom domains, instant zero-rebuild rollbacks, and Gemini-powered build diagnostics.",
    image:
      "https://raw.githubusercontent.com/Halimunnisa0127/deployx/main/frontend/src/assets/images/deployx.png",
    tags: [
      "React.js",
      "Redux Toolkit",
      "JavaScript",
      "Tailwind CSS",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Docker",
      "Caddy",
      "OAuth",
      "GitHub Webhooks",
      "Google Gemini",
    ],
    category: "web app",
    github: "https://github.com/Halimunnisa0127/deployx/tree/main",
    webapp: "https://deployx-dun.vercel.app",
  },
  {
    id: 2,
    title: "Fashion E-Commerce Platform",
    date: "Mar 2026",
    description:
      "A full-stack MERN e-commerce platform built for scalable online fashion shopping. Supports JWT authentication, bcrypt hashing, email password reset, role-based access control (RBAC), persistent cart state via Redux Toolkit, server-side Razorpay HMAC signature verification, and hardened APIs with Helmet and CORS.",
    image:
      "https://raw.githubusercontent.com/Halimunnisa0127/Halimunnisa_portfolio/main/Halimunnisa-portfolio/public/Home.png",
    tags: [
      "React.js",
      "Redux Toolkit",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Razorpay",
      "JWT",
      "RBAC",
    ],
    category: "web app",
    github: "https://github.com/Halimunnisa0127/fashion-ecommerce-mern.git",
    webapp: "https://fashion-ecommerce-mern.vercel.app",
  },
  {
    id: 3,
    title: "Sustainable E-Commerce (EcoMind AI)",
    date: "Mar 2026",
    description:
      "EcoMind AI System is an AI-assisted sustainable commerce platform that integrates Llama 3.1 with real business workflows to automate product discovery, sustainability insights, and storefront operations.",
    image:
      "https://raw.githubusercontent.com/Halimunnisa0127/Sustainable-E-Commerce/main/frontend/public/Home.png",
    tags: [
      "React.js",
      "Redux Toolkit",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Llama 3.1",
    ],
    category: "web app",
    github: "https://github.com/Halimunnisa0127/Sustainable-E-Commerce.git",
    webapp: "https://sustainable-e-commerce.vercel.app",
  },
  {
    id: 4,
    title: "Food Delivery Web App",
    date: "Jun 2025 - Jul 2025",
    description:
      "A responsive food ordering web application built with React, Vite, JavaScript, and Bootstrap. Features restaurant listings, detailed menu item views, dynamic cart management, and a smooth checkout flow.",
    image:
      "https://raw.githubusercontent.com/Halimunnisa0127/food-delivery-app/c3a48ca5bc1526b81ae263fa12b3bc29fd612ad7/food-delivery-app/images/home.png",
    tags: ["React.js", "Vite", "JavaScript", "Bootstrap"],
    category: "web app",
    github: "https://github.com/Halimunnisa0127/food-delivery-app",
    webapp: "https://food-delivery-app-psi-five.vercel.app",
  },
  {
    id: 5,
    title: "Product Transparency Dashboard",
    date: "Oct 2025",
    description:
      "A product transparency and management dashboard that empowers producers to showcase quality and sustainability metrics, combining clean data visualization with AI-driven insights.",
    image:
      "https://raw.githubusercontent.com/Halimunnisa0127/hedamo-transparency-dashboard/6eb7b18b5e59c7f026f20f272074e28477a294fd/hedamo-transparency/public/Dashboard.png",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    category: "web app",
    github: "https://github.com/Halimunnisa0127/hedamo-transparency-dashboard",
    webapp: "https://hedamo-transparency-dashboard-hv2v.vercel.app",
  },
  {
    id: 6,
    title: "Anti-Fraud Model for Internet Loans",
    date: "Mar 2024 - Jul 2024",
    description:
      "Developed a deep neural network for fraud detection in internet loans using Lending Club data to strengthen loan application security. Achieved 91.52% accuracy in detecting fraudulent applications with an 8.48% false-positive rate.",
    image: AdminLogin,
    tags: ["Python", "Django", "ORM", "JavaScript", "MySQL"],
    category: "Deep learning",
    github: "https://github.com/Halimunnisa0127/Internet-Loan-Fraud-Detection",
  },
  {
    id: 8,
    title: "Bridal Makeup Portfolio & Booking",
    date: "July 2026",
    description:
      "A high-performance, dark-aesthetic portfolio and booking website tailored for bridal makeup artists, wedding stylists, and luxury salons—crafted with editorial motion to showcase portfolios and convert visitors into booked consultations.",
    image:
      "https://raw.githubusercontent.com/Halimunnisa0127/bridal-makeup-template/main/frontend/src/assets/images/hero-page.png",
    tags: [
      "React 19",
      "Vite 6",
      "Framer Motion 12",
      "GSAP",
      "JavaScript",
      "Tailwind CSS",
      "Lucide React",
    ],
    category: "web app",
    github: "https://github.com/Halimunnisa0127/bridal-makeup-template",
    webapp: "https://bridal-makeup-template.vercel.app",
  },
  {
    id: 7,
    title: "Companies Directory",
    date: "Nov 2025",
    description:
      "A web directory designed to help users discover, filter, and connect with businesses across various industries.",
    image:
      "https://raw.githubusercontent.com/Halimunnisa0127/Companies-Directory/cbd2ab349e056744f2cbf0d255c1bdebc898093c/companies-directory/public/companies-directory.png",
    tags: ["React.js", "JavaScript", "Tailwind CSS"],
    category: "web app",
    github: "https://github.com/Halimunnisa0127/Companies-Directory",
    webapp: "https://companies-directory-gamma.vercel.app",
  },
];
