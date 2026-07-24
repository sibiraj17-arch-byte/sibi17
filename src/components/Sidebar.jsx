import { useCallback, useEffect, useRef, useState } from "react";
import { profile } from "../data/portfolioData";

const NAV_ITEMS = [
  { id: "home", label: "Home", idx: "01" },
  { id: "about", label: "About", idx: "02" },
  { id: "experience", label: "Experience", idx: "03" },
  { id: "projects", label: "Projects", idx: "04" },
  { id: "achievements", label: "Achievements", idx: "05" },
];

const MIN_SIDEBAR_W = 240;
const MAX_SIDEBAR_W = 400;
const DEFAULT_SIDEBAR_W = 280;

function SocialIcon({ type }) {
  const icons = {
    linkedin: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
      </svg>
    ),
    twitter: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.9 2H22l-7.6 8.7L23 22h-6.9l-5.4-6.6L4.5 22H1.4l8.1-9.3L1 2h7l4.9 6 5.9-6zm-1.2 18h1.9L7.3 4H5.2l12.5 16z" />
      </svg>
    ),
    github: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.1.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-1.99 1.03-2.7-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.9-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.71 1.03 1.6 1.03 2.7 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
      </svg>
    ),
    instagram: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.55.22.95.47 1.37.89.42.42.67.82.89 1.37.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.55-.47.95-.89 1.37-.42.42-.82.67-1.37.89-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.37-.89 3.7 3.7 0 0 1-.89-1.37c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.55.47-.95.89-1.37.42-.42.82-.67 1.37-.89.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07zM12 0C8.74 0 8.33.01 7.05.07c-1.28.06-2.15.26-2.91.56a5.9 5.9 0 0 0-2.13 1.39A5.9 5.9 0 0 0 .62 4.14c-.3.76-.5 1.63-.56 2.91C0 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.28.26 2.15.56 2.91.31.79.72 1.46 1.39 2.13.67.67 1.34 1.08 2.13 1.39.76.3 1.63.5 2.91.56C8.33 24 8.74 24 12 24s3.67-.01 4.95-.07c1.28-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.39 5.9 5.9 0 0 0 1.39-2.13c.3-.76.5-1.63.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.28-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.39-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.63-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 12 18.16 6.16 6.16 0 0 0 12 5.84zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.84-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z" />
      </svg>
    ),
  };
  return icons[type] || null;
}

export default function Sidebar({ activeSection, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const [display, setDisplay] = useState("");
  const [width, setWidth] = useState(DEFAULT_SIDEBAR_W);
  const draggingRef = useRef(false);

  // Restore a previously saved sidebar width, and apply it as a CSS var
  // so both the sidebar and the main content offset stay in sync.
  useEffect(() => {
    const saved = Number(localStorage.getItem("sidebar-w"));
    const initial = saved && saved >= MIN_SIDEBAR_W && saved <= MAX_SIDEBAR_W ? saved : DEFAULT_SIDEBAR_W;
    setWidth(initial);
    document.documentElement.style.setProperty("--sidebar-w", `${initial}px`);
  }, []);

  const handleDrag = useCallback((clientX) => {
    const next = Math.min(MAX_SIDEBAR_W, Math.max(MIN_SIDEBAR_W, clientX));
    setWidth(next);
    document.documentElement.style.setProperty("--sidebar-w", `${next}px`);
  }, []);

  useEffect(() => {
    const onMouseMove = (e) => {
      if (!draggingRef.current) return;
      handleDrag(e.clientX);
    };
    const onTouchMove = (e) => {
      if (!draggingRef.current || !e.touches[0]) return;
      handleDrag(e.touches[0].clientX);
    };
    const stopDrag = () => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      document.body.classList.remove("sidebar-resizing");
      setWidth((w) => {
        localStorage.setItem("sidebar-w", String(w));
        return w;
      });
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove);
    window.addEventListener("mouseup", stopDrag);
    window.addEventListener("touchend", stopDrag);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("mouseup", stopDrag);
      window.removeEventListener("touchend", stopDrag);
    };
  }, [handleDrag]);

  const startDrag = (e) => {
    e.preventDefault();
    draggingRef.current = true;
    document.body.classList.add("sidebar-resizing");
  };

  const resetWidth = () => {
    setWidth(DEFAULT_SIDEBAR_W);
    document.documentElement.style.setProperty("--sidebar-w", `${DEFAULT_SIDEBAR_W}px`);
    localStorage.setItem("sidebar-w", String(DEFAULT_SIDEBAR_W));
  };

  // Simple role-rotator typed effect for the sidebar subtitle
  useEffect(() => {
    const role = profile.roles[roleIdx];
    let i = 0;
    let deleting = false;
    let timeout;

    const tick = () => {
      if (!deleting) {
        i++;
        setDisplay(role.slice(0, i));
        if (i === role.length) {
          timeout = setTimeout(() => {
            deleting = true;
            tick();
          }, 1400);
          return;
        }
      } else {
        i--;
        setDisplay(role.slice(0, i));
        if (i === 0) {
          setRoleIdx((r) => (r + 1) % profile.roles.length);
          return;
        }
      }
      timeout = setTimeout(tick, deleting ? 35 : 65);
    };

    timeout = setTimeout(tick, 200);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roleIdx]);

  const handleNav = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <>
      <div className="mobile-topbar">
        <div className="brand">
          <img src={profile.avatar} alt={profile.name} />
          {profile.name}
        </div>
        <button
          className="menu-toggle"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      <aside className={`sidebar${mobileOpen ? " open" : ""}`} aria-label="Primary navigation">
        <div className="sidebar-avatar">
          <img src={profile.avatar} alt={profile.name} />
          <span className="status-dot" aria-hidden="true" />
        </div>
        <h1 className="sidebar-name">{profile.name}</h1>
        <p className="sidebar-role mono" aria-live="polite">
          {display}
          <span className="cursor" aria-hidden="true" />
        </p>

        <div className="sidebar-socials">
          <a href={profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <SocialIcon type="linkedin" />
          </a>
          <a href={profile.social.twitter} target="_blank" rel="noreferrer" aria-label="X (Twitter)">
            <SocialIcon type="twitter" />
          </a>
          <a href={profile.social.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <SocialIcon type="github" />
          </a>
          <a href={profile.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
            <SocialIcon type="instagram" />
          </a>
        </div>

        <nav className="sidebar-nav">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  className={activeSection === item.id ? "active" : ""}
                  onClick={() => handleNav(item.id)}
                  aria-current={activeSection === item.id ? "true" : undefined}
                >
                  <span className="idx">{item.idx}</span> {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-resume">
          <a className="btn-resume" href={profile.resumeUrl} download>
            ↓ Download Resume
          </a>
        </div>

        <div
          className="sidebar-resize-handle"
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize sidebar"
          onMouseDown={startDrag}
          onTouchStart={startDrag}
          onDoubleClick={resetWidth}
          title="Drag to resize · double-click to reset"
        >
          <span className="sidebar-resize-grip" aria-hidden="true" />
        </div>
      </aside>
    </>
  );
}
