import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-heading">
        <span className="eyebrow">03 · EXPERIENCE</span>
        <h2>Where I've worked</h2>
        <p>From production feature work to security internships — most recent first.</p>
      </div>

      <div className="timeline">
        {experience.map((exp, i) => (
          <div className={`timeline-item${i < 2 ? " featured" : ""}`} key={exp.id}>
            <div className="timeline-dot" />
            <div className="timeline-card">
              <div className="timeline-head">
                <h4>{exp.role}</h4>
                <span className="timeline-period mono">{exp.period}</span>
              </div>
              <div className="timeline-company">{exp.company}</div>
              {exp.project && <div className="timeline-project mono">Project: {exp.project}</div>}
              <ul className="timeline-points">
                {exp.points.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
              <div className="tag-row">
                {exp.tech.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
