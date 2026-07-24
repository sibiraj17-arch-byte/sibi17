import { profile } from "../data/portfolioData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-contact">
          <a href={`mailto:${profile.email}`}>✉ {profile.email}</a>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>☎ {profile.phone}</a>
        </div>

        <div className="footer-socials">
          <a href={profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
          <a href={profile.social.github} target="_blank" rel="noreferrer" aria-label="GitHub">gh</a>
          <a href={profile.social.twitter} target="_blank" rel="noreferrer" aria-label="X (Twitter)">x</a>
          <a href={profile.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">ig</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {year} {profile.name}. All rights reserved.</span>
      </div>
    </footer>
  );
}
