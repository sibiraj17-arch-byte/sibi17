import { useEffect, useRef, useState } from "react";
import { profile, education, skillGroups, certifications } from "../data/portfolioData";

function SkillBar({ skill }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="skill-row" ref={ref}>
      <div className="skill-row-top">
        <span>{skill.name}</span>
        <span className="skill-val mono">{skill.level}%</span>
      </div>
      <div className="skill-bar-track">
        <div
          className={`skill-bar-fill${inView ? " in-view" : ""}`}
          style={{ width: `${skill.level}%` }}
        />
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-heading">
        <span className="eyebrow">02 · ABOUT</span>
        <h2>Who I am, what I've studied, what I'm good at</h2>
        <p>Java &amp; Spring Boot fundamentals paired with a cybersecurity mindset.</p>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <img src={profile.avatar} alt={profile.name} />
          <div className="about-facts">
            <div>
              <span className="fact-label">Location</span>
              <span>{profile.location}</span>
            </div>
            <div>
              <span className="fact-label">Email</span>
              <span>{profile.email}</span>
            </div>
            <div>
              <span className="fact-label">Focus</span>
              <span>Java &amp; Spring Boot</span>
            </div>
            <div>
              <span className="fact-label">Degree</span>
              <span>B.E. CSE, 2026</span>
            </div>
          </div>
        </div>

        <div className="about-body">
          <p>{profile.about}</p>

          <h3 style={{ marginBottom: 16, fontSize: "1.1rem" }}>Education</h3>
          {education.map((edu) => (
            <div className="edu-item" key={edu.id}>
              <h4>{edu.degree}</h4>
              <div className="edu-period mono">{edu.period}</div>
              <div className="edu-school">{edu.school}</div>
              <div className="edu-detail">{edu.detail}</div>
            </div>
          ))}

          <h3 style={{ margin: "16px 0 4px", fontSize: "1.1rem" }}>Certifications</h3>
          <div className="cert-list">
            {certifications.map((cert) => (
              <span className="cert-pill" key={cert.id}>
                {cert.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 36 }}>
        <h3 style={{ marginBottom: 18, fontSize: "1.15rem" }}>Skills</h3>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div key={group.id}>
              <span className="skill-group-label mono">{group.label}</span>
              {group.skills.map((skill) => (
                <SkillBar skill={skill} key={skill.name} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
