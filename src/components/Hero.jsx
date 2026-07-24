import { useEffect, useState } from "react";
import { profile, skillGroups } from "../data/portfolioData";

const BOOT_LINES = [
  { text: "$ whoami", type: "prompt" },
  { text: profile.name, type: "plain" },
  { text: "$ cat role.txt", type: "prompt" },
  { text: "Java Spring Boot Developer · Cybersecurity Enthusiast", type: "plain" },
  { text: "$ status --check", type: "prompt" },
  { text: `production build ${skillGroups.length > 0 ? "passed" : "passed"} ✓`, type: "ok" },
  { text: "$ focus --current", type: "prompt" },
  { text: "Shipping features at Prohance India", type: "amber" },
];

export default function Hero({ onNavigate }) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (visibleCount >= BOOT_LINES.length) return;
    const t = setTimeout(() => setVisibleCount((c) => c + 1), 420);
    return () => clearTimeout(t);
  }, [visibleCount]);

  return (
    <section id="home" className="hero">
      <div className="hero-grid">
        <div>
          <div className="hero-kicker">
            <span className="bar" />
            JAVA · SPRING BOOT · SECURITY
          </div>
          <h1>
            Building secure <span>backend systems</span> — end to end.
          </h1>
          <p className="hero-sub">{profile.about}</p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => onNavigate("projects")}>
              View Projects
            </button>
            <button className="btn btn-ghost" onClick={() => onNavigate("experience")}>
              See Experience
            </button>
          </div>
        </div>

        <div className="hero-terminal" aria-hidden="true">
          <div className="hero-terminal-bar">
            <span />
            <span />
            <span />
            <span className="hero-terminal-title mono">sibiraj@portfolio: ~</span>
          </div>
          <div className="hero-terminal-body">
            {BOOT_LINES.slice(0, visibleCount).map((line, i) => (
              <div className="line" key={i}>
                {line.type === "prompt" ? (
                  <span className="prompt">{line.text}</span>
                ) : (
                  <span className={line.type === "ok" ? "ok" : line.type === "amber" ? "amber" : ""}>
                    {line.text}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
