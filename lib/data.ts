export const site = {
  name: "Sahan Thiwanka",
  fullName: "Sahan Thiwanka De Silva",
  roles: [
    "Full-Stack Developer",
    "AI Researcher",
    "Healthcare AI Builder",
  ],
  tagline:
    "I build production-grade web applications with React, Next.js and TypeScript — and research privacy-preserving AI for healthcare.",
  location: "Colombo, Sri Lanka",
  email: "sahanthiwanka.desilva@gmail.com",
  phone: "+94 769 397 108",
  phoneHref: "tel:+94769397108",
  github: "https://github.com/SahanThiwanka",
  linkedin: "https://www.linkedin.com/in/sahan-thiwanka",
  cv: "/Sahan_Thiwanka_CV.pdf",
};

export const stats = [
  { value: "1+", label: "Years Industry Experience" },
  { value: "2", label: "Degrees (BSc Hons · MSc)" },
];

export const about = {
  summary: [
    "I'm a Full-Stack Developer and AI Researcher with 1+ year of industry experience building production-grade web applications using React.js, Next.js, TypeScript and Node.js.",
    "Right now I'm conducting advanced MSc research on Privacy-Preserving Federated AI for Early Sepsis Prediction — developing hybrid machine learning and deep learning models on real ICU clinical data, with a production Clinical Decision Support System deployment.",
    "I hold a BSc (Hons) in Software Engineering from the University of Plymouth, and I'm passionate about building at the intersection of modern software engineering and healthcare AI.",
  ],
  focus: [
    {
      title: "Full-Stack Web Development",
      description:
        "Production apps with React, Next.js, TypeScript, Node.js and FastAPI — from UI to database.",
      icon: "code",
    },
    {
      title: "AI & Machine Learning Research",
      description:
        "Federated learning, deep learning on clinical time-series, and explainable AI with PyTorch.",
      icon: "brain",
    },
    {
      title: "Blockchain & Web3",
      description:
        "Decentralized apps on Ethereum with Solidity, Ethers.js, Hardhat and IPFS.",
      icon: "blocks",
    },
    {
      title: "Mobile Development",
      description:
        "Cross-platform mobile apps with Flutter and Firebase, shipped for real clients.",
      icon: "smartphone",
    },
  ],
};

export const skillGroups = [
  {
    title: "Frontend",
    icon: "monitor",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Three.js",
    ],
  },
  {
    title: "Backend",
    icon: "server",
    skills: ["Node.js", "FastAPI", "Python", "REST APIs", "PHP", "Java"],
  },
  {
    title: "AI & Machine Learning",
    icon: "brain",
    skills: [
      "PyTorch",
      "LightGBM",
      "Scikit-learn",
      "Federated Learning",
      "OpenAI API",
      "Groq",
      "SHAP",
      "NumPy",
      "Pandas",
    ],
  },
  {
    title: "Databases & Cloud",
    icon: "database",
    skills: ["PostgreSQL", "Firebase", "MongoDB", "MySQL"],
  },
  {
    title: "Blockchain",
    icon: "blocks",
    skills: [
      "Solidity",
      "Ethers.js",
      "Web3.js",
      "Hardhat",
      "IPFS",
      "Ethereum",
      "MetaMask",
    ],
  },
  {
    title: "Tools & DevOps",
    icon: "wrench",
    skills: [
      "Docker",
      "Docker Compose",
      "Git",
      "GitHub",
      "VS Code",
      "Figma",
      "Android Studio",
      "Postman",
    ],
  },
];

export const experience = [
  {
    role: "MSc AI Researcher",
    company: "NSBM Green University",
    period: "Sep 2024 — Present",
    location: "Sri Lanka",
    current: true,
    points: [
      "Designing and developing an end-to-end AI Clinical Decision Support System (CDSS) for early ICU sepsis prediction using federated learning and hybrid deep learning architectures.",
      "Built and evaluated 30+ model configurations across 3 research phases on PhysioNet 2019 ICU data.",
      "Delivered a production-style CDSS dashboard deployed via Docker, PostgreSQL, FastAPI and Next.js.",
    ],
    tech: ["Python", "PyTorch", "FastAPI", "Next.js", "PostgreSQL", "Docker"],
  },
  {
    role: "Mobile App Developer",
    company: "DDS Techvira",
    period: "Jul 2023 — Jul 2024",
    location: "Sri Lanka",
    current: false,
    points: [
      "Built and maintained front-end features for mobile applications using Flutter, React.js and Node.js, delivering UI improvements across multiple client projects in a fast-paced startup.",
      "Integrated backend services and REST APIs, contributing to cross-platform mobile and web application development across multiple concurrent projects.",
      "Collaborated across the full development lifecycle — from requirements gathering to deployment — with Git-based version control and agile workflows.",
      "Improved mobile application performance and user experience through optimized code, UI/UX enhancements and targeted debugging.",
    ],
    tech: ["Flutter", "React.js", "Node.js", "REST APIs", "Git"],
  },
];

export const research = {
  label: "MSc Research Spotlight",
  title: "Privacy-Preserving Federated CDSS for Early Sepsis Prediction",
  institution: "NSBM Green University · Sep 2024 — Present",
  description:
    "An end-to-end AI Clinical Decision Support System that predicts sepsis in ICU patients hours before onset — trained collaboratively across hospitals without ever sharing raw patient data.",
  highlights: [
    "Built and evaluated 30+ model configurations across 3 research phases — clinical rule-based baselines (SIRS, qSOFA), machine learning (LightGBM, Logistic Regression) and deep learning (LSTM, GRU-D, CNN-LSTM-Transformer, GRU-D-Transformer) — on PhysioNet 2019 ICU data.",
    "Implemented Federated Learning (FedAvg) across two simulated hospitals, enabling collaborative model training on sensitive clinical data without raw data sharing between institutions.",
    "Extended clinical evaluation with patient-level lead-time analysis, alert burden assessment, calibration (ECE, Brier Score) and utility-based threshold optimization for real-world ICU deployment readiness.",
    "Delivered a production-style CDSS dashboard with role-based authentication, audit logging, real-time risk visualization and alert management.",
  ],
  metrics: [
    { value: "30+", label: "Model configurations" },
    { value: "3", label: "Research phases" },
    { value: "2", label: "Federated hospitals" },
    { value: "ICU", label: "PhysioNet 2019 data" },
  ],
  tech: [
    "Python",
    "PyTorch",
    "LightGBM",
    "Scikit-learn",
    "Federated Learning",
    "FastAPI",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Docker",
  ],
};

export const projects = [
  {
    title: "SmartCare Connect",
    subtitle: "AI-Powered Healthcare Platform",
    description:
      "A full-featured healthcare management platform connecting patients and doctors across web and mobile — appointment scheduling, role-based dashboards, secure record sharing, an AI health assistant powered by OpenAI and Groq, and real-time health tracking with automated emergency email alerts. Optimized for offline use as a PWA.",
    image: "/images/smartcare.png",
    icon: "heart-pulse",
    link: "https://smartcare-sahan.vercel.app/",
    tech: [
      "Next.js",
      "TypeScript",
      "Firebase",
      "OpenAI API",
      "Groq",
      "Tailwind CSS",
      "PWA",
    ],
    accent: "cyan",
  },
  {
    title: "Blockchain Medical Records",
    subtitle: "Final Year Project · Decentralized Health Data",
    description:
      "A decentralized, tamper-proof medical record system on the Ethereum blockchain, built to enhance healthcare data accuracy and patient privacy. Patients securely add, view and share records with authorized healthcare providers through MetaMask authentication.",
    image: "/images/med.png",
    icon: "shield-check",
    link: "https://medical-records-flame.vercel.app/",
    tech: [
      "Next.js",
      "Solidity",
      "TypeScript",
      "Ethers.js",
      "Hardhat",
      "MetaMask",
      "Tailwind CSS",
    ],
    accent: "violet",
  },
  {
    title: "EazyGo",
    subtitle: "University Shuttle Tracking App",
    description:
      "Dual mobile applications for shuttle drivers and students with real-time GPS location, arrival time estimation and live seat availability — powered by a Raspberry Pi 4 with onboard image processing for automated passenger counting.",
    image: null,
    icon: "bus",
    link: null,
    tech: ["Flutter", "Firebase", "PHP", "Python", "MySQL", "Raspberry Pi"],
    accent: "emerald",
  },
];

export const education = [
  {
    degree: "MSc — Information Technology",
    school: "NSBM Green University, Sri Lanka",
    period: "Sep 2024 — Dec 2026",
    detail: "Research: Privacy-Preserving Federated AI for Early Sepsis Prediction",
  },
  {
    degree: "BSc (Hons) — Software Engineering",
    school: "University of Plymouth, United Kingdom",
    period: "2020 — 2023",
    detail: "Final Year Project: Blockchain Medical Record Management System",
  },
];

export const certifications = [
  {
    title: "Next.js App Router Fundamentals",
    issuer: "Vercel",
    year: "May 2025",
  },
  {
    title: "Industry Preparation Training Programme",
    issuer: "Professional Training",
    year: "2022",
  },
];
