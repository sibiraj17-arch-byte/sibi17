import { certifications, achievements } from "../data/portfolioData";

function BadgeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="5" />
      <path d="M8.5 12.5L7 22l5-3 5 3-1.5-9.5" />
    </svg>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="section-heading">
        <span className="eyebrow">05 · CERTIFICATIONS &amp; ACHIEVEMENTS</span>
        <h2>Recognition along the way</h2>
        <p>Certifications earned and milestones from competitions, hackathons, and self-driven challenges.</p>
      </div>

      <h3 className="achievements-subhead">Certifications</h3>
      <div className="certs-grid">
        {certifications.map((cert) => (
          <div className="cert-card" key={cert.id}>
            <div className="cert-card-icon">
              <BadgeIcon />
            </div>
            <div>
              <h4>{cert.name}</h4>
              <div className="cert-issuer mono">{cert.issuer}</div>
              <div className="cert-date">{cert.date}</div>
              {cert.credentialId && <div className="cert-credential mono">ID: {cert.credentialId}</div>}
            </div>
          </div>
        ))}
      </div>

      <h3 className="achievements-subhead">Achievements &amp; Milestones</h3>
      <div className="achievements-grid">
        {achievements.map((a) => (
          <div className="achievement-card" key={a.id}>
            {a.image && (
              <div className="achievement-photo">
                <img src={a.image} alt={a.title} loading="lazy" />
              </div>
            )}
            <div className="achievement-body">
              <h4>{a.title}</h4>
              <div className="achievement-org mono">{a.org}</div>
              <p>{a.description}</p>
              <div className="tag-row">
                {a.tags.map((t) => (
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
