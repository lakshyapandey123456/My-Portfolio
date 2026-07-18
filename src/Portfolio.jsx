import { useState, useEffect, useRef } from "react";
import { Mail, ExternalLink, ArrowUpRight, Menu, X, Trophy, Link2 } from "lucide-react";

// Lucide dropped brand/logo icons in recent versions, so these two are small inline SVGs instead.
const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width={props.size || 16} height={props.size || 16} fill="currentColor" {...props}>
    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.09 3.29 9.4 7.86 10.93.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.71 5.4-5.29 5.69.42.36.78 1.07.78 2.16 0 1.56-.02 2.82-.02 3.2 0 .31.21.68.8.56A10.53 10.53 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
  </svg>
);
const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" width={props.size || 16} height={props.size || 16} fill="currentColor" {...props}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.14 1.45-2.14 2.94v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.38 4.27 5.48v6.26zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
  </svg>
);

/* ============================================================================
   ✏️  TYPE YOUR SPECIFICATIONS HERE
   Everything about YOU lives in this one object. Edit the values below —
   you never need to touch the layout code beneath it.
============================================================================ */
const CONFIG = {
  name: "Lakshya Pandey",
  tagline: "I build interfaces that feel like they were made by hand.",
  email: "lakshyapandey123456@gmail.com",
  socials: {
    github: "https://github.com/lakshyapandey123456",
    linkedin: "https://linkedin.com/in/lakshya-pandey-180a19373",
  },
  about:
    "I'm on my way to becoming a software engineer, one problem at a time. Most of my growth has come from grinding DSA and competitive programming — hours spent breaking down problems, chasing better time complexity, and rewriting the same solution until it's clean. That habit of thinking in algorithms now shapes how I approach everything I build, from picking the right data structure to reasoning about how a system should scale.",

  skills: [
    { group: "Core CS", items: ["DSA", "OOPS", "DBMS", "OS", "CN"] },
    { group: "Web", items: ["HTML", "CSS", "JavaScript"] },
    { group: "Backend", items: ["NodeJS", "Express"] },
  ],

  achievements: [
    "Solved more than 1400 problems across all platforms in DSA + Competitive Programming",
    "Solved more than 1100 problems in DSA, including 700+ on LeetCode and 400+ on GeeksforGeeks",
    "3★ on CodeChef",
    "Pupil on Codeforces",
  ],

  // 🔗 Paste your profile links below — leave a value as "" to hide that card.
  profiles: [
    { name: "LeetCode", url: "https://leetcode.com/u/Lakshya-Pandey/" },
    { name: "Codeforces", url: "https://codeforces.com/profile/lakshyapandey123456" },
    { name: "CodeChef", url: "https://www.codechef.com/users/hitman53" },
    { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/profile/lakshyapanp5wl?tab=activity" },
    { name: "Codolio", url: "https://codolio.com/profile/Lakshya%20Pandey" },
  ],
};
/* ========================== END OF SPECIFICATIONS ========================= */

const SECTIONS = ["Index", "About", "Achievements", "Profiles", "Contact"];

export default function Portfolio() {
  const [active, setActive] = useState("Index");
  const [menuOpen, setMenuOpen] = useState(false);
  const refs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.dataset.section);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    Object.values(refs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    refs.current[id]?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div
      style={{
        "--ink": "#eef2ff",
        "--paper": "#0b132b",
        "--paper-2": "#142850",
        "--gold": "#f2b705",
        "--slate": "#93a5c4",
        "--line": "#22345c",
        fontFamily: "'IBM Plex Sans', 'Inter', sans-serif",
        background: "var(--paper)",
        color: "var(--ink)",
        minHeight: "100vh",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,500;9..144,600&family=IBM+Plex+Sans:wght@400;500&family=IBM+Plex+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        .fraunces { font-family: 'Fraunces', serif; }
        .mono { font-family: 'IBM Plex Mono', monospace; }
        a { color: inherit; }
        ::selection { background: var(--gold); color: var(--paper); }
      `}</style>

      {/* Top bar */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "18px 32px",
          borderBottom: "1px solid var(--line)",
          background: "rgba(11,19,43,0.85)",
          backdropFilter: "blur(6px)",
        }}
      >
        <span className="mono" style={{ fontSize: 13, letterSpacing: 1 }}>
          {CONFIG.name.toUpperCase()}
        </span>
        <nav style={{ display: "flex", gap: 28 }} className="mono desktop-nav">
          {SECTIONS.map((s, i) => (
            <button
              key={s}
              onClick={() => scrollTo(s)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: 13,
                letterSpacing: 0.5,
                color: active === s ? "var(--gold)" : "var(--slate)",
                display: "none",
              }}
              className="nav-btn"
            >
              {String(i).padStart(2, "0")} {s}
            </button>
          ))}
        </nav>
        <button
          className="mono menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "none",
            border: "1px solid var(--line)",
            borderRadius: 4,
            padding: "6px 10px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          {menuOpen ? <X size={14} /> : <Menu size={14} />}
          Menu
        </button>
      </header>

      {menuOpen && (
        <div
          className="mono"
          style={{
            position: "fixed",
            inset: 0,
            top: 57,
            zIndex: 19,
            background: "var(--paper)",
            padding: 32,
          }}
        >
          {SECTIONS.map((s, i) => (
            <div
              key={s}
              onClick={() => scrollTo(s)}
              style={{
                padding: "18px 0",
                borderBottom: "1px solid var(--line)",
                fontSize: 20,
                cursor: "pointer",
              }}
            >
              {String(i).padStart(2, "0")} — {s}
            </div>
          ))}
        </div>
      )}

      {/* Hero / Index */}
      <section
        ref={(el) => (refs.current["Index"] = el)}
        data-section="Index"
        style={{
          minHeight: "88vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "60px 32px",
          maxWidth: 980,
          margin: "0 auto",
        }}
      >
        <h1
          className="fraunces"
          style={{
            fontSize: "clamp(40px, 8vw, 84px)",
            fontWeight: 500,
            lineHeight: 1.02,
            margin: "0 0 24px",
          }}
        >
          {CONFIG.name}
        </h1>
        <p
          style={{
            fontSize: "clamp(16px, 2vw, 21px)",
            color: "var(--slate)",
            maxWidth: 560,
            lineHeight: 1.55,
            margin: 0,
          }}
        >
          {CONFIG.tagline}
        </p>
        <div style={{ display: "flex", gap: 16, marginTop: 40 }}>
          <button
            className="mono"
            onClick={() => scrollTo("Achievements")}
            style={{
              padding: "12px 22px",
              background: "var(--ink)",
              color: "var(--paper)",
              border: "none",
              borderRadius: 4,
              cursor: "pointer",
              fontSize: 13,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            View achievements <ArrowUpRight size={14} />
          </button>
          <button
            className="mono"
            onClick={() => scrollTo("Contact")}
            style={{
              padding: "12px 22px",
              background: "transparent",
              color: "var(--ink)",
              border: "1px solid var(--line)",
              borderRadius: 4,
              cursor: "pointer",
              fontSize: 13,
            }}
          >
            Get in touch
          </button>
        </div>
      </section>

      {/* About */}
      <Section refs={refs} id="About" label="01 — About">
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 40 }}>
          <p className="fraunces" style={{ fontSize: "clamp(20px, 3vw, 30px)", lineHeight: 1.5, fontWeight: 300, maxWidth: 760 }}>
            {CONFIG.about}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 56px" }}>
            {CONFIG.skills.map((group) => (
              <div key={group.group}>
                <div className="mono" style={{ fontSize: 12, color: "var(--gold)", marginBottom: 10, letterSpacing: 1 }}>
                  {group.group.toUpperCase()}
                </div>
                {group.items.map((item) => (
                  <div key={item} style={{ fontSize: 15, color: "var(--slate)", marginBottom: 4 }}>
                    {item}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Achievements */}
      <Section refs={refs} id="Achievements" label="02 — Achievements">
        <div style={{ display: "flex", flexDirection: "column" }}>
          {CONFIG.achievements.map((a, i) => (
            <div
              key={a}
              className="achievement-row"
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 20,
                padding: "22px 0",
                borderBottom: "1px solid var(--line)",
                transition: "border-color 0.2s ease",
              }}
            >
              <Trophy size={18} style={{ color: "var(--gold)", flexShrink: 0, marginTop: 3 }} />
              <div className="fraunces" style={{ fontSize: 19, lineHeight: 1.5, maxWidth: 700 }}>
                {a}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Profiles */}
      <Section refs={refs} id="Profiles" label="03 — Profiles">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 16,
          }}
        >
          {CONFIG.profiles.map((p) =>
            p.url ? (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="achievement-row"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 18px",
                  border: "1px solid var(--line)",
                  borderRadius: 6,
                  textDecoration: "none",
                  transition: "border-color 0.2s ease",
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15 }}>
                  <Link2 size={16} style={{ color: "var(--gold)" }} /> {p.name}
                </span>
                <ExternalLink size={14} style={{ opacity: 0.5 }} />
              </a>
            ) : (
              <div
                key={p.name}
                className="mono"
                style={{
                  padding: "16px 18px",
                  border: "1px dashed var(--line)",
                  borderRadius: 6,
                  color: "var(--slate)",
                  fontSize: 13,
                }}
              >
                {p.name} — paste link in CONFIG.profiles
              </div>
            )
          )}
        </div>
      </Section>

      {/* Contact */}
      <Section refs={refs} id="Contact" label="04 — Contact">
        <div style={{ display: "flex", flexDirection: "column", gap: 24, paddingBottom: 40 }}>
          <p className="fraunces" style={{ fontSize: "clamp(24px, 4vw, 40px)", fontWeight: 500, maxWidth: 620, lineHeight: 1.2 }}>
            Have something in mind? I'd like to hear about it.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            <a
              href={`mailto:${CONFIG.email}`}
              className="mono"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "12px 20px",
                background: "var(--ink)",
                color: "var(--paper)",
                borderRadius: 4,
                textDecoration: "none",
                fontSize: 13,
              }}
            >
              <Mail size={14} /> {CONFIG.email}
            </a>
            <a
              href={CONFIG.socials.github}
              target="_blank"
              rel="noreferrer"
              className="mono"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "12px 20px",
                border: "1px solid var(--line)",
                borderRadius: 4,
                textDecoration: "none",
                fontSize: 13,
              }}
            >
              <GithubIcon size={14} /> GitHub
            </a>
            <a
              href={CONFIG.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="mono"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "12px 20px",
                border: "1px solid var(--line)",
                borderRadius: 4,
                textDecoration: "none",
                fontSize: 13,
              }}
            >
              <LinkedinIcon size={14} /> LinkedIn
            </a>
          </div>
        </div>
      </Section>

      <footer
        className="mono"
        style={{
          textAlign: "center",
          padding: "24px 32px",
          fontSize: 12,
          color: "var(--slate)",
          borderTop: "1px solid var(--line)",
        }}
      >
        © {new Date().getFullYear()} {CONFIG.name} — built with React
      </footer>

      <style>{`
        @media (min-width: 720px) {
          .nav-btn { display: inline-block !important; }
          .menu-toggle { display: none !important; }
        }
      `}</style>
    </div>
  );
}

function Section({ refs, id, label, children }) {
  return (
    <section
      ref={(el) => (refs.current[id] = el)}
      data-section={id}
      style={{
        padding: "80px 32px",
        maxWidth: 980,
        margin: "0 auto",
        borderTop: "1px solid var(--line)",
      }}
    >
      <div className="mono" style={{ fontSize: 12, color: "var(--slate)", marginBottom: 32, letterSpacing: 1 }}>
        {label}
      </div>
      {children}
    </section>
  );
}
