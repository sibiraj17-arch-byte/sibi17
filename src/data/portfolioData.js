// Single source of truth for all portfolio content.
// Both the visible sections and the chatbot read from here,
// so the bot's answers can never drift out of sync with the page.

export const profile = {
  name: "Sibiraj B",
  roles: ["Java Spring Boot Developer", "Backend Developer", "Cybersecurity Enthusiast"],
  location: "Thanjavur, Tamil Nadu, India",
  email: "sibiabi2817@gmail.com",
  phone: "+91 7904770768",
  resumeUrl: "/assets/img/resume.pdf",
  avatar: "/assets/img/profile.jpg",
  social: {
    linkedin: "https://www.linkedin.com/in/sibiraj17/",
    twitter: "https://x.com/Imsibi_17",
    github: "https://github.com/sibiraj17-arch-byte",
    instagram: "https://www.instagram.com/sibi_.17/?hl=en",
  },
  about:
    "I'm Sibiraj, a Java & Spring Boot learner with a strong foundation in cybersecurity and AI. I enjoy building secure, scalable backend systems — from REST APIs and database design to production-ready services. Currently working in production environments, I care about writing clean code, solving real problems, and constantly leveling up.",
};

export const education = [
  {
    id: "edu-be",
    degree: "B.E. Computer Science Engineering",
    period: "2022 — 2026",
    school: "Kongunadu College of Engineering and Technology, Trichy",
    detail: "CGPA 8.5. Focused on Java & Spring Boot development, cybersecurity, and AI/ML, alongside project work, certifications, and hackathons.",
  },
  {
    id: "edu-hsc",
    degree: "Higher Secondary Certificate (Maths–Biology)",
    period: "2020 — 2022",
    school: "Allwin Higher Secondary School, Thanjavur",
    detail: "Scored 87% in the public examination, building a strong analytical foundation.",
  },
];

export const skillGroups = [
  {
    id: "backend",
    label: "Java & Backend Development",
    skills: [
      { name: "Java", level: 85 },
      { name: "Spring Boot", level: 80 },
      { name: "MySQL", level: 80 },
      { name: "REST APIs", level: 82 },
      { name: "React", level: 78 },
      { name: "HTML / CSS", level: 85 },
    ],
  },
  {
    id: "security",
    label: "Security & Cloud",
    skills: [
      { name: "Cybersecurity", level: 90 },
      { name: "Networking", level: 80 },
      { name: "AWS Cloud", level: 78 },
      { name: "Security Tools", level: 75 },
    ],
  },
];

export const certifications = [
  {
    id: "aws-ccp",
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "Issued Sep 2024 · Expires Sep 2027",
    credentialId: "eced741431634773818fa53fb047bbc5",
  },
  {
    id: "novitech-crypto",
    name: "Strengthening Cloud Defense with Cryptography",
    issuer: "NoviTech R&D Pvt Ltd",
    date: "Issued Sep 2024",
  },
  {
    id: "kodacy-aiml",
    name: "Artificial Intelligence and Machine Learning",
    issuer: "Kodacy",
    date: "Issued Mar 2024",
    credentialId: "e07556362afd328f",
  },
  {
    id: "csi-upes",
    name: "Stay Safe Online — Best Practices",
    issuer: "Computer Society of India · UPES",
    date: "Issued Sep 2023",
  },
  {
    id: "ceeras-pentest",
    name: "Penetration Testing",
    issuer: "Ceeras Recon",
    date: "Feb 2025 — Jun 2025",
  },
];

// Awards, recognitions, and milestones — shown with supporting photos where available.
export const achievements = [
  {
    id: "ppg-institute",
    title: "Triple win at PPG Institute of Technology",
    org: "PPG Institute of Technology",
    description:
      "Won 1st prize in Tech Talk, 2nd prize in Paper Presentation, and 2nd prize in Web Design — presenting research and building live in front of judges across three separate events.",
    image: "/assets/img/achievements/achievement-ppg.jpg",
    tags: ["1st · Tech Talk", "2nd · Paper Presentation", "2nd · Web Design"],
  },
  {
    id: "kongu-paper",
    title: "1st Prize — Paper Presentation",
    org: "Kongu Engineering College",
    description:
      "Won 1st prize for a paper presentation at Kongu Engineering College, backed by mentor guidance and strong technical research.",
    image: "/assets/img/achievements/achievement-kongu.jpg",
    tags: ["1st · Paper Presentation"],
  },
  {
    id: "uyir-hackathon",
    title: "Uyir Road Safety Hackathon 2025 — Top 147 of 3500+ teams",
    org: "Sri Krishna College of Engineering and Technology",
    description:
      "Represented Team InnoFrenzy at the Grand Finale with SafExit, a road-safety training prototype built with Unity WebGL, React, and MongoDB. Presented to IPS officers, IIT Bombay experts, and blockchain professionals, finishing in the top 147 of 3500+ teams.",
    image: "/assets/img/achievements/achievement-hackathon.jpg",
    tags: ["Top 147 / 3500+ teams", "Unity WebGL", "React", "MongoDB"],
  },
  {
    id: "100-days-cyber",
    title: "100 Days of Cybersecurity — Completed",
    org: "Self-driven challenge",
    description:
      "Completed a 100-day cybersecurity learning journey, capped off by building a Cybersecurity Toolkit web app (Flask) with a Password Strength Checker, Port Scanner, File Integrity Checker (SHA-256), and message encrypt/decrypt tools.",
    image: "/assets/img/achievements/achievement-100days.svg",
    tags: ["Python", "Flask", "Cryptography"],
  },
  {
    id: "flutter-workshop",
    title: "Mobile App Development Workshop — Flutter & Dart",
    org: "Marcello Tech, in association with MSME, Govt. of India",
    description:
      "Completed a two-day hands-on workshop on mobile app development with Flutter and Dart, hosted with support from Kongunadu College of Engineering and Technology.",
    tags: ["Flutter", "Dart"],
  },
  {
    id: "treasurer",
    title: "Treasurer, Computer Science Engineering Association",
    org: "Kongunadu College of Engineering and Technology",
    description:
      "Served as Treasurer for the CSE Association — handling budgets, managing finances, and supporting the smooth execution of department tech events.",
    tags: ["Leadership", "Jul 2025 — May 2026"],
  },
];

// Work experience, most recent first.
export const experience = [
  {
    id: "prohance",
    company: "Prohance India Pvt Ltd",
    role: "Intern – Production Developer",
    period: "May 2026 — Aug 2026",
    tech: ["Java", "React"],
    project: "Prohance Sales Demo Portal",
    points: [
      "Worked on production environment development and maintenance of the Prohance Sales Demo Portal.",
      "Contributed to feature development, bug fixes, and performance optimization using Java and React.",
      "Collaborated within a live production codebase, gaining experience with real release cycles.",
    ],
  },
  {
    id: "smartcliff",
    company: "Smart Cliff Learning Solutions LLP",
    role: "Java Developer Trainee",
    period: "Dec 2025 — Apr 2026",
    tech: ["Java", "Spring Boot", "MySQL", "React"],
    points: [
      "Learned backend development with Java, Spring Boot fundamentals, and MySQL database management.",
      "Worked on real-world projects implementing REST APIs and connecting them to a React frontend.",
      "Built a solid foundation in structuring backend applications end-to-end.",
    ],
  },
  {
    id: "redusers",
    company: "The Red Users",
    role: "Cybersecurity Analyst",
    period: "May 2025 — Jun 2025",
    tech: ["SIEM", "Threat Intel"],
    points: [
      "Monitored and analyzed suspicious activity using SIEM tools, log analysis, and threat intelligence feeds.",
      "Learned the incident response lifecycle: detection, containment, eradication, and recovery.",
      "Gained insight into security frameworks like ISO/IEC 27001 and compliance requirements.",
    ],
  },
  {
    id: "ceeras",
    company: "Ceeras — Recon",
    role: "Penetration Tester",
    period: "Feb 2025 — Jun 2025",
    tech: ["Nmap", "Burp Suite", "Metasploit"],
    points: [
      "Identified, analyzed, and exploited real-world vulnerabilities using Nmap, Burp Suite, Metasploit, and manual testing.",
      "Drafted professional penetration test reports with risk ratings, impact analysis, and remediation guidance.",
      "Learned how secure configurations, patching, and monitoring reduce organizational risk.",
    ],
  },
  {
    id: "kodacy",
    company: "Kodacy, Kerala",
    role: "AI & ML Intern",
    period: "Feb 2024 — Mar 2024",
    tech: ["Python", "ML"],
    points: [
      "Gained hands-on experience in data preprocessing, model building, and evaluation.",
      "Worked on real-world machine learning projects, strengthening Python and data analysis skills.",
    ],
  },
];

// Projects, newest / most detailed first.
export const projects = [
  {
    id: "hms",
    name: "Hospital Management System",
    tagline: "Role-based platform for clinics and hospitals",
    tech: ["Java", "Spring Boot", "React", "MySQL"],
    description:
      "A hospital management platform with three distinct, role-based experiences — admin, doctor, and patient — built on a Java backend, MySQL database, and a React frontend.",
    features: [
      "Role-based authentication and authorization",
      "Appointment scheduling with availability checks",
      "Electronic medical records (EMR)",
      "Prescription management",
    ],
    roles: [
      {
        id: "admin",
        label: "Admin",
        items: ["Manage doctors", "Manage patients", "Manage appointments", "Generate reports", "View system analytics"],
      },
      {
        id: "doctor",
        label: "Doctor",
        items: ["View appointments", "Manage patient medical records", "Write prescriptions", "View patient history"],
      },
      {
        id: "patient",
        label: "Patient",
        items: ["Book appointments", "View medical history", "Manage profile", "View doctor availability"],
      },
    ],
    icon: "pulse",
  },
  {
    id: "safexit",
    name: "SafExit",
    tagline: "Road-safety training simulator — Uyir Hackathon 2025",
    tech: ["Unity WebGL", "React", "MongoDB"],
    description:
      "Grand Finale project for the Uyir Road Safety Hackathon 2025, built with Team InnoFrenzy. Simulates real-time traffic scenarios to train and empower experts on road safety — finished top 147 of 3500+ teams.",
    icon: "chart",
    repo: "https://github.com/sibiraj17-arch-byte/SafExit",
  },
  {
    id: "staticeye",
    name: "Static Eye",
    tagline: "Static analysis framework for Android security",
    tech: ["Androguard", "JADX", "XGBoost"],
    description: "A tool that detects vulnerabilities in Android applications through static analysis.",
    icon: "shield",
    repo: "https://github.com/sibiraj17-arch-byte/Static-framework",
  },
  {
    id: "forensicx",
    name: "ForensicX",
    tagline: "Digital forensics investigation tool",
    tech: ["Digital Forensics"],
    description: "Software for data extraction, preservation, and cyber investigation workflows.",
    icon: "search",
    repo: "https://github.com/sibiraj17-arch-byte/digital-forensic-tool_cyber",
  },
  {
    id: "pentestframework",
    name: "Pentest Framework",
    tagline: "Modular Python toolkit for penetration testing",
    tech: ["Python", "Nmap", "Automation"],
    description: "A modular penetration testing framework built during hands-on offensive security work, chaining recon, scanning, and reporting steps.",
    icon: "lock",
    repo: "https://github.com/sibiraj17-arch-byte/pentest_framework",
  },
  {
    id: "passwordmeter",
    name: "Password Strength Meter",
    tagline: "Password strength checker, built in Python",
    tech: ["Python"],
    description: "A standalone password strength checker — one of the tools later folded into the 100 Days of Cybersecurity toolkit.",
    icon: "lock",
    repo: "https://github.com/sibiraj17-arch-byte/password_strength_meter_python",
  },
  {
    id: "wifisec",
    name: "Wi-Fi Security Analyzer",
    tagline: "Network scanning and hardening, in React",
    tech: ["React", "Bettercap", "Scapy"],
    description: "A React-based tool using Bettercap and Scapy for scanning and securing Wi-Fi networks.",
    icon: "wifi",
  },
  {
    id: "webguard",
    name: "WebGuard Pro",
    tagline: "Real-time malicious site detection",
    tech: ["Browser Extension", "ML"],
    description: "An intelligent browser extension that flags malicious websites in real time.",
    icon: "globe",
  },
  {
    id: "fraud",
    name: "Fraud Detection System",
    tagline: "ML-based transaction monitoring",
    tech: ["Machine Learning", "Python"],
    description: "A machine learning system that detects fraudulent transactions with high accuracy.",
    icon: "chart",
  },
  {
    id: "trustiot",
    name: "Trust IoT",
    tagline: "Multi-layered IoT security framework",
    tech: ["IoT", "Encryption"],
    description: "Device authentication, encryption, and real-time monitoring to protect IoT ecosystems.",
    icon: "lock",
  },
];
