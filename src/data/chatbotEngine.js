import { profile, education, skillGroups, experience, projects, certifications, achievements } from "./portfolioData";

const smartCliff = experience.find((e) => e.id === "smartcliff");
const prohance = experience.find((e) => e.id === "prohance");
const redusers = experience.find((e) => e.id === "redusers");
const ceeras = experience.find((e) => e.id === "ceeras");
const kodacy = experience.find((e) => e.id === "kodacy");
const hms = projects.find((p) => p.id === "hms");

function expBlock(exp) {
  const projLine = exp.project ? ` Project: ${exp.project}.` : "";
  return `${exp.role} at ${exp.company} (${exp.period}). Tech: ${exp.tech.join(", ")}.${projLine} ${exp.points.join(" ")}`;
}

function projBlock(p) {
  return `${p.name} — ${p.description} Tech: ${p.tech.join(", ")}.${p.repo ? ` Repo: ${p.repo}` : ""}`;
}

function certBlock(c) {
  const idLine = c.credentialId ? ` (Credential ID: ${c.credentialId})` : "";
  return `${c.name} — ${c.issuer}, ${c.date}${idLine}`;
}

function achieveBlock(a) {
  return `${a.title} (${a.org}) — ${a.description}`;
}

const allSkills = skillGroups.flatMap((g) => g.skills.map((s) => s.name));

// Each intent has a list of trigger phrases (all lower-case, matched as substrings)
// and a response built from the shared portfolio data.
const INTENTS = [
  {
    id: "experience-all",
    triggers: ["what is your experience", "your experience", "work experience", "tell me about your experience", "internships"],
    response:
      `Sibiraj has held several internship / trainee roles:\n\n` +
      `• ${expBlock(prohance)}\n\n` +
      `• ${expBlock(smartCliff)}\n\n` +
      `• ${expBlock(redusers)}\n\n` +
      `• ${expBlock(ceeras)}\n\n` +
      `• ${expBlock(kodacy)}`,
  },
  {
    id: "smartcliff",
    triggers: ["smart cliff", "smartcliff", "learning solutions"],
    response: `Here's the Smart Cliff experience: ${expBlock(smartCliff)}`,
  },
  {
    id: "prohance",
    triggers: ["prohance"],
    response: `Here's the Prohance internship: ${expBlock(prohance)}`,
  },
  {
    id: "redusers",
    triggers: ["red users", "redusers"],
    response: `Here's the Red Users experience: ${expBlock(redusers)}`,
  },
  {
    id: "ceeras",
    triggers: ["ceeras", "recon", "penetration tester"],
    response: `Here's the Ceeras internship: ${expBlock(ceeras)}`,
  },
  {
    id: "kodacy",
    triggers: ["kodacy"],
    response: `Here's the Kodacy AI/ML internship: ${expBlock(kodacy)}. He also holds the Kodacy AI/ML certification.`,
  },
  {
    id: "hms",
    triggers: ["hospital management", "hms"],
    response:
      `${hms.name} — ${hms.description} Built with ${hms.tech.join(", ")}. ` +
      `It has three roles: Admin (${hms.roles[0].items.join(", ")}); Doctor (${hms.roles[1].items.join(", ")}); ` +
      `Patient (${hms.roles[2].items.join(", ")}). Click the card in the Projects section to see the full role breakdown.`,
  },
  {
    id: "safexit",
    triggers: ["safexit", "hackathon", "uyir", "road safety"],
    response:
      `SafExit was the Grand Finale project for the Uyir Road Safety Hackathon 2025, built with Team InnoFrenzy using Unity WebGL, React, and MongoDB. ` +
      `It simulates real-time traffic training scenarios and was presented to IPS officers, IIT Bombay experts, and blockchain professionals. The team finished in the top 147 of 3500+ teams.`,
  },
  {
    id: "projects",
    triggers: ["what projects", "your projects", "projects have you done", "tell me about your projects", "github projects"],
    response:
      `Sibiraj has built ${projects.length} projects, spanning Java/backend systems, hackathon work, and security tooling:\n\n` +
      projects.map((p) => `• ${projBlock(p)}`).join("\n\n"),
  },
  {
    id: "single-project",
    triggers: ["static eye", "staticeye", "forensicx", "forensic", "wi-fi security", "wifi security", "webguard", "fraud detection", "trust iot", "trustiot", "pentest framework", "password strength"],
    response: (text) => {
      const match = projects.find((p) => {
        const name = p.name.toLowerCase();
        return text.includes(name) || name.includes(text) || text.split(" ").every((w) => name.includes(w));
      });
      return match ? projBlock(match) : `Check the Projects section for the full list — Sibiraj has built ${projects.length} projects in Java/backend, security, and ML.`;
    },
  },
  {
    id: "skills",
    triggers: ["what are your skills", "your skills", "skill set", "tech stack", "technologies"],
    response: `Core stack: ${allSkills.join(", ")}. Sibiraj focuses on Java & Spring Boot backend development (Java, Spring Boot, MySQL, REST APIs) with a cybersecurity background layered on top.`,
  },
  {
    id: "education",
    triggers: ["education", "college", "degree", "studied", "university", "cgpa", "12th", "hsc", "school"],
    response: education.map((e) => `${e.degree}, ${e.school} (${e.period}). ${e.detail}`).join("\n\n"),
  },
  {
    id: "certifications",
    triggers: ["certification", "certificate", "aws", "cloud practitioner"],
    response: `Certifications:\n\n` + certifications.map((c) => `• ${certBlock(c)}`).join("\n\n"),
  },
  {
    id: "achievements",
    triggers: ["achievement", "award", "prize", "won", "hackathon result", "recognition", "milestone", "treasurer", "leadership"],
    response: `Achievements & milestones:\n\n` + achievements.map((a) => `• ${achieveBlock(a)}`).join("\n\n"),
  },
  {
    id: "who",
    triggers: ["who are you", "about you", "introduce yourself", "tell me about sibiraj", "who is sibiraj", "tell me about yourself"],
    response: `${profile.about}`,
  },
  {
    id: "why-hire",
    triggers: ["why should i hire", "why hire", "strengths", "what makes you"],
    response: `${profile.about} On top of that, he's picked up real production experience (Prohance, Smart Cliff), hands-on security work (Ceeras, The Red Users), and a track record of shipping projects end-to-end — from Hospital Management System to hackathon builds like SafExit.`,
  },
  {
    id: "location",
    triggers: ["where are you", "location", "based in", "live"],
    response: `Sibiraj is based in ${profile.location}.`,
  },
  {
    id: "github",
    triggers: ["github", "repo", "source code", "code link"],
    response: `You can find all of Sibiraj's code on GitHub: ${profile.social.github}`,
  },
  {
    id: "contact",
    triggers: ["contact", "email", "phone", "reach you", "hire you", "linkedin"],
    response: `You can reach Sibiraj at ${profile.email} or ${profile.phone}, or find the socials in the footer — LinkedIn, GitHub, X, and Instagram.`,
  },
  {
    id: "resume",
    triggers: ["resume", "cv"],
    response: `You can download the full resume from the sidebar "Download Resume" button.`,
  },
  {
    id: "thanks",
    triggers: ["thank", "thanks", "thank you"],
    response: `You're welcome! Let me know if there's anything else you'd like to know about Sibiraj's work.`,
  },
  {
    id: "greeting",
    triggers: ["hi", "hello", "hey"],
    response: `Hey! I'm the portfolio assistant. Ask me about Sibiraj's experience, projects, skills, certifications, achievements, or education.`,
  },
];

const FALLBACK =
  "I couldn't find that in the portfolio content, but I can answer questions about experience, projects, skills, certifications, achievements, or education — try one of the suggestions below.";

export function getBotResponse(input) {
  const text = input.trim().toLowerCase();
  if (!text) return FALLBACK;
  for (const intent of INTENTS) {
    if (intent.triggers.some((t) => text.includes(t))) {
      return typeof intent.response === "function" ? intent.response(text) : intent.response;
    }
  }
  return FALLBACK;
}

export const SUGGESTED_QUESTIONS = [
  "What is your experience?",
  "Tell me about your projects",
  "What are your certifications?",
  "What achievements have you won?",
  "What are your skills?",
  "Tell me about your education",
  "Tell me about SafExit",
  "Who are you?",
];
