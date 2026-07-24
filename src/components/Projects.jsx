import { useState } from "react";
import { projects } from "../data/portfolioData";

const ICONS = {
  pulse: "M3 12h4l2-7 4 14 2-7h6",
  shield: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.35-4.35",
  wifi: "M2 9c6-6 14-6 20 0M5 12.5c4-4 10-4 14 0M8.5 16c2-2 5-2 7 0M12 20h.01",
  globe: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2c2.5 2.5 4 6 4 10s-1.5 7.5-4 10c-2.5-2.5-4-6-4-10s1.5-7.5 4-10z",
  chart: "M4 20V10M12 20V4M20 20v-7",
  lock: "M6 11V7a6 6 0 1 1 12 0v4M5 11h14v9H5z",
};

function ProjectIcon({ type }) {
  const path = ICONS[type] || ICONS.shield;
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

function RepoLink({ href }) {
  if (!href) return null;
  return (
    <a className="project-repo-link" href={href} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.1.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-1.99 1.03-2.7-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.9-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.71 1.03 1.6 1.03 2.7 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
      </svg>
      Repo
    </a>
  );
}

function FeaturedProject({ project }) {
  const [activeRole, setActiveRole] = useState(project.roles[0].id);
  const role = project.roles.find((r) => r.id === activeRole);

  return (
    <div className="project-featured">
      <div className="project-featured-badge mono">★ FEATURED PROJECT</div>
      <div className="project-featured-top">
        <div className="project-card-icon project-featured-icon">
          <ProjectIcon type={project.icon} />
        </div>
        <div>
          <h3>{project.name}</h3>
          <div className="project-featured-tagline mono">{project.tagline}</div>
        </div>
      </div>

      <p className="project-featured-desc">{project.description}</p>

      <ul className="feature-list">
        {project.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <div className="tag-row" style={{ marginBottom: 22 }}>
        {project.tech.map((t) => (
          <span className="tag" key={t}>
            {t}
          </span>
        ))}
      </div>

      <div className="role-tabs" role="tablist" aria-label="View by user role">
        {project.roles.map((r) => (
          <button
            key={r.id}
            role="tab"
            aria-selected={activeRole === r.id}
            className={`role-tab${activeRole === r.id ? " active" : ""}`}
            onClick={() => setActiveRole(r.id)}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className="role-panel" role="tabpanel">
        <ul>
          {role.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Projects() {
  const featured = projects.find((p) => p.roles);
  const rest = projects.filter((p) => !p.roles);

  return (
    <section id="projects" className="section">
      <div className="section-heading">
        <span className="eyebrow">04 · PROJECTS</span>
        <h2>Things I've built</h2>
        <p>A mix of Java/backend systems, security tooling, and applied ML.</p>
      </div>

      {featured && <FeaturedProject project={featured} />}

      <div className="projects-grid">
        {rest.map((project) => (
          <div className="project-card" key={project.id}>
            <div className="project-card-icon">
              <ProjectIcon type={project.icon} />
            </div>
            <h4>{project.name}</h4>
            <div className="project-tagline">{project.tagline}</div>
            <p>{project.description}</p>
            <div className="tag-row">
              {project.tech.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
            <div className="project-card-footer">
              <RepoLink href={project.repo} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
