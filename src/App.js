import React, { useEffect, useState } from "react";
import "./App.css";
import {
  PROFILE,
  KPI_STATS,
  FEATURED_WEBSITES,
  EXPERIENCE,
  SKILL_GROUPS,
  EDUCATION,
} from "./data/portfolioData";
import { ClinicCarousel } from "./Components/ClinicCarousel";

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem("portfolio-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch (_) {}
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <div id="top">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="container nav-wrap">
          <a href="#top" className="brand">
            <span className="brand-dot" aria-hidden="true" />
            <span>{PROFILE.name}</span>
          </a>

          <nav aria-label="Primary">
            <ul className="nav-links">
              <li><a href="#featured">Work</a></li>
              <li><a href="#clinics">Clinics</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#education">Education</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-pressed={theme === "dark"}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? "☀ Light" : "☾ Dark"}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* Hero */}
        <section className="hero">
          <div className="container">
            <div className="hero-grid">
              <div>
                <p className="status-pill">
                  <span className="status-dot" aria-hidden="true" />
                  <span>{PROFILE.availability}</span>
                </p>
                <h1 className="hero-title">{PROFILE.name}</h1>
                <p className="hero-role">{PROFILE.roleHeadline}</p>
                <p className="hero-summary">{PROFILE.summary}</p>
                <div className="hero-ctas">
                  <a className="btn btn-primary" href={PROFILE.resumes.dataAnalyst} target="_blank" rel="noopener noreferrer">
                    Data Analyst Resume ↗
                  </a>
                  <a className="btn btn-secondary" href={PROFILE.resumes.seoTech} target="_blank" rel="noopener noreferrer">
                    SEO / AEO Resume ↗
                  </a>
                  <a className="btn btn-secondary" href="#clinics">
                    Explore 160+ Clinics
                  </a>
                  <a className="btn btn-secondary" href="#contact">
                    Contact Me
                  </a>
                </div>
              </div>

              <div className="hero-avatar-card">
                <div className="hero-avatar-frame">
                  <img
                    className="hero-avatar"
                    src={`${process.env.PUBLIC_URL}/profile-clean.jpg`}
                    alt="Portrait of Aravindhan B, Data Analyst and Marketing BI Analyst"
                    width="300"
                    height="300"
                  />
                </div>
              </div>
            </div>

            <div className="kpi-strip" aria-label="Key career metrics">
              {KPI_STATS.map((stat) => (
                <div key={stat.label} className="kpi-card">
                  <p className="kpi-value">{stat.value}</p>
                  <p className="kpi-label">{stat.label}</p>
                  <p className="kpi-sub">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Live Websites (Clickable Thumbnails) */}
        <section id="featured" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">Featured Live Websites</p>
                <h2 className="section-title">E-Commerce & High-Traffic Sports Platforms</h2>
                <p className="section-desc">
                  Click any live thumbnail below to open the platform directly and explore the domains behind my Power BI, Tableau, and SEO case studies.
                </p>
              </div>
            </div>

            <div className="projects-grid">
              {FEATURED_WEBSITES.map((site) => (
                <a
                  key={site.id}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card-link"
                >
                  <div className="project-thumb-wrap">
                    <img
                      src={`${process.env.PUBLIC_URL}${site.thumbnail}`}
                      alt={`${site.title} live website preview`}
                      className="project-thumb"
                      loading="lazy"
                    />
                    <span className="project-badge">{site.metric}</span>
                  </div>
                  <div className="project-body">
                    <p className="project-role">{site.role}</p>
                    <h3 className="project-title">{site.title}</h3>
                    <p className="project-desc">{site.description}</p>
                    <div className="tag-row">
                      {site.tags.map((t) => (
                        <span key={t} className="tag">{t}</span>
                      ))}
                    </div>
                    <span className="project-cta-line">Visit live website ↗</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Moving Clickable Clinic Logo Carousel */}
        <ClinicCarousel />

        {/* Experience */}
        <section id="experience" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">Career Journey</p>
                <h2 className="section-title">Work Experience</h2>
                <p className="section-desc">
                  Structured cleanly across Marketing BI (SQL + Power BI at CloudHospital), B2B E-Commerce (Power BI at Horeca Store), and Sports Publishing (Tableau at Sportskeeda).
                </p>
              </div>
            </div>

            <div className="exp-list">
              {EXPERIENCE.map((job) => (
                <article key={`${job.company}-${job.period}`} className="exp-card">
                  <div className="exp-head">
                    <div>
                      <h3 className="exp-role">{job.role}</h3>
                      <a
                        className="exp-company"
                        href={job.website}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {job.company} · {job.location} ↗
                      </a>
                    </div>
                    <div className="exp-meta">
                      <span className="exp-period">{job.period}</span>
                      <span className="exp-badge">{job.badge}</span>
                    </div>
                  </div>
                  <ul className="exp-bullets">
                    {job.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section clinics-section">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">Core Capabilities</p>
                <h2 className="section-title">Analytics, BI & SEO Toolkit</h2>
              </div>
            </div>
            <div className="skills-grid">
              {SKILL_GROUPS.map((group) => (
                <article key={group.title} className="skill-card">
                  <h3>{group.title}</h3>
                  <p className="skill-sub">{group.subtitle}</p>
                  <div className="tag-row">
                    {group.skills.map((s) => (
                      <span key={s} className="tag">{s}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">Academic Background</p>
                <h2 className="section-title">Education & Certification</h2>
              </div>
            </div>
            <div className="edu-grid">
              {EDUCATION.map((ed) => (
                <article key={ed.degree} className="edu-card">
                  <span className="edu-year">{ed.year}</span>
                  <h3 className="edu-degree">{ed.degree}</h3>
                  <p className="edu-school">{ed.school}</p>
                  <p className="edu-score">{ed.score}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section contact-section">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">Let's Connect</p>
                <h2 className="section-title">Ready to Join Immediately</h2>
                <p className="section-desc">
                  Open to Data Analyst, Marketing BI Analyst, SEO Analyst, and Technical SEO / AEO-GEO roles — Remote, Bengaluru, or Chennai.
                </p>
              </div>
            </div>

            <div className="contact-grid">
              <a className="contact-card" href={`mailto:${PROFILE.email}`}>
                <span className="contact-label">Email</span>
                <span className="contact-val">{PROFILE.email}</span>
              </a>
              <a className="contact-card" href={`tel:${PROFILE.phone.replace(/-/g, "")}`}>
                <span className="contact-label">Phone</span>
                <span className="contact-val">{PROFILE.phone}</span>
              </a>
              <a className="contact-card" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                <span className="contact-label">LinkedIn</span>
                <span className="contact-val">aravindhan-b-08a126220 ↗</span>
              </a>
              <a className="contact-card" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                <span className="contact-label">GitHub</span>
                <span className="contact-val">Aravind101999 ↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          © {new Date().getFullYear()} {PROFILE.name} · Built with React & modern web standards · Hosted on Netlify
        </div>
      </footer>
    </div>
  );
}
