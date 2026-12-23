import React, { useMemo, useRef, useState, useEffect } from "react";
import clinicsData from "../data/clinics.json";
import "./ClinicCarousel.css";

const TOP_SPECIALTIES = [
  "All",
  "Plastic Surgery",
  "Dermatology",
  "Ophthalmology",
  "Dentistry",
  "Orthopedics",
  "Stem Cell",
  "OB-GYN",
  "Urology",
  "Korean Medicine",
];

// Optional Google Apps Script Web App URL to mirror submissions live into Google Sheets
// (Portfolio Access Requests - Aravindhan B). Netlify Forms always captures every lead as primary storage.
const SHEET_WEBHOOK_URL = process.env.REACT_APP_SHEET_WEBHOOK_URL || "";

function ClinicLogo({ clinic }) {
  const [failed, setFailed] = useState(false);
  const initials = useMemo(() => {
    const words = clinic.name.replace(/[^a-zA-Z0-9\s]/g, "").split(/\s+/).filter(Boolean);
    if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
    return (words[0] || "CL").slice(0, 2).toUpperCase();
  }, [clinic.name]);

  const hue = useMemo(() => {
    let h = 0;
    for (let i = 0; i < clinic.name.length; i++) h = (h * 31 + clinic.name.charCodeAt(i)) % 360;
    return h;
  }, [clinic.name]);

  if (failed) {
    return (
      <span
        className="clinic-logo-fallback"
        aria-hidden="true"
        style={{ background: `hsl(${hue}, 65%, 92%)`, color: `hsl(${hue}, 62%, 30%)` }}
      >
        {initials}
      </span>
    );
  }

  return (
    <img
      className="clinic-logo-img"
      src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(clinic.domain)}&sz=128`}
      alt={`${clinic.name} logo`}
      width="44"
      height="44"
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

function ClinicCard({ clinic }) {
  return (
    <a
      className="clinic-card"
      href={clinic.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${clinic.name} website (${clinic.specialty}, ${clinic.city})`}
    >
      <ClinicLogo clinic={clinic} />
      <div className="clinic-card-meta">
        <span className="clinic-card-name">{clinic.name}</span>
        <span className="clinic-card-sub">
          {clinic.specialty} · {clinic.city}
        </span>
      </div>
      <span className="clinic-card-arrow" aria-hidden="true">↗</span>
    </a>
  );
}

export function ClinicCarousel() {
  const [unlocked, setUnlocked] = useState(() => {
    try {
      return window.sessionStorage.getItem("clinic_portfolio_unlocked") === "true";
    } catch (_) {
      return false;
    }
  });
  const [visitorName, setVisitorName] = useState("");
  const [visitorEmail, setVisitorEmail] = useState("");
  const [visitorCompany, setVisitorCompany] = useState("");
  const [formState, setFormState] = useState("idle"); // idle | submitting | error
  const [errorMsg, setErrorMsg] = useState("");

  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState("carousel");
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef(null);

  const countBySpec = useMemo(() => {
    const map = { All: clinicsData.length };
    clinicsData.forEach((c) => {
      map[c.specialty] = (map[c.specialty] || 0) + 1;
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return clinicsData.filter((c) => {
      const matchSpec = selectedSpecialty === "All" || c.specialty === selectedSpecialty;
      const matchQ =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.specialty.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.domain.toLowerCase().includes(q);
      return matchSpec && matchQ;
    });
  }, [selectedSpecialty, query]);

  const rowA = useMemo(() => filtered.slice(0, Math.ceil(filtered.length / 2)), [filtered]);
  const rowB = useMemo(() => filtered.slice(Math.ceil(filtered.length / 2)), [filtered]);

  useEffect(() => {
    const mq = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq && mq.matches) setIsPaused(true);
  }, []);

  const scrollTrack = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const handleUnlock = async (e) => {
    e.preventDefault();
    const name = visitorName.trim();
    const email = visitorEmail.trim();
    const company = visitorCompany.trim();
    if (!name || name.length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setErrorMsg("");
    setFormState("submitting");
    const ts = new Date().toISOString();

    const payload = new URLSearchParams({
      "form-name": "clinic-access",
      name,
      email,
      company,
      requested_section: "Korean Clinic Portfolio",
      timestamp: ts,
      source_url: window.location.href,
    });

    try {
      // Primary: Netlify Forms (reliable, zero exposed keys)
      await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: payload.toString(),
      }).catch(() => {});

      // Optional mirror: Google Sheet Apps Script Web App
      if (SHEET_WEBHOOK_URL) {
        await fetch(SHEET_WEBHOOK_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            timestamp: ts,
            name,
            email,
            company,
            requested_section: "Korean Clinic Portfolio",
            source_url: window.location.href,
          }),
        }).catch(() => {});
      }

      try {
        window.sessionStorage.setItem("clinic_portfolio_unlocked", "true");
      } catch (_) {}
      setUnlocked(true);
      setFormState("idle");
    } catch (_) {
      setFormState("error");
      setErrorMsg("Could not submit right now. Please try again.");
    }
  };

  return (
    <section
      id="clinics"
      className="section clinics-section"
      aria-roledescription={unlocked ? "carousel" : undefined}
      aria-label="Korean SaaS Clinic Clients"
    >
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">CloudHospital Inc. · Verified Client Portfolio</p>
            <h2 className="section-title">
              {clinicsData.length}+ Verified Live Korean Clinic Websites
            </h2>
            <p className="section-desc">
              {unlocked
                ? "Verified root domains (no /en redirects, dead URLs removed). Click any clinic card to open its live website."
                : "Out of respect for client privacy, individual clinic names and links are hidden behind a quick recruiter verification step. Share your name and email to unlock the live carousel."}
            </p>
          </div>
          {unlocked && (
            <div className="clinic-toolbar">
              <button
                type="button"
                className="btn-control"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? "Play moving clinic logo carousel" : "Pause moving clinic logo carousel"}
              >
                {isPaused ? "▶ Play" : "⏸ Pause"}
              </button>
              <button
                type="button"
                className="btn-control"
                onClick={() => setViewMode((m) => (m === "carousel" ? "grid" : "carousel"))}
              >
                {viewMode === "carousel" ? `⊞ View All (${filtered.length})` : "⇄ Carousel View"}
              </button>
            </div>
          )}
        </div>

        {!unlocked ? (
          <div className="gate-layout">
            {/* Public Anonymized Specialty Breakdown (safe & NDA-friendly) */}
            <div className="gate-preview-card">
              <span className="gate-lock-badge">🔒 Client Details Protected</span>
              <h3 className="gate-preview-title">Portfolio Scope by Specialty</h3>
              <p className="gate-preview-desc">
                Aggregated view of verified, working clinic websites where I supported Power BI KPI dashboards, SQL data validation, technical SEO, and multilingual indexing.
              </p>
              <div className="spec-summary-grid">
                {TOP_SPECIALTIES.filter((s) => s !== "All" && countBySpec[s]).map((spec) => (
                  <div key={spec} className="spec-summary-item">
                    <span className="spec-summary-count">{countBySpec[spec]}</span>
                    <span className="spec-summary-label">{spec}</span>
                  </div>
                ))}
              </div>
              <p className="gate-note">
                Every URL has been checked live for HTTP 200 status and cleaned to its root domain (broken domains excluded).
              </p>
            </div>

            {/* Lead Capture Gate Form */}
            <form
              name="clinic-access"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              className="gate-form-card"
              onSubmit={handleUnlock}
              noValidate
            >
              <input type="hidden" name="form-name" value="clinic-access" />
              <p hidden>
                <label>
                  Don't fill this out: <input name="bot-field" />
                </label>
              </p>

              <h3 className="gate-form-title">Unlock Live Clinic Links</h3>
              <p className="gate-form-sub">
                For hiring managers &amp; recruiters — enter your name and email to view the live clickable carousel immediately.
              </p>

              <div className="gate-field">
                <label htmlFor="visitor-name">Full Name *</label>
                <input
                  id="visitor-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                />
              </div>

              <div className="gate-field">
                <label htmlFor="visitor-email">Email Address *</label>
                <input
                  id="visitor-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={visitorEmail}
                  onChange={(e) => setVisitorEmail(e.target.value)}
                />
              </div>

              <div className="gate-field">
                <label htmlFor="visitor-company">Company / Role (optional)</label>
                <input
                  id="visitor-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="e.g. Recruiter at Acme Corp"
                  value={visitorCompany}
                  onChange={(e) => setVisitorCompany(e.target.value)}
                />
              </div>

              {errorMsg && (
                <p className="gate-error" role="alert">
                  {errorMsg}
                </p>
              )}

              <button type="submit" className="btn btn-primary gate-submit" disabled={formState === "submitting"}>
                {formState === "submitting" ? "Unlocking..." : "Reveal Live Clinic Portfolio →"}
              </button>
              <p className="gate-privacy">
                Your details are used only to know who reviewed my work — never sold or spammed.
              </p>
            </form>
          </div>
        ) : (
          <>
            <div className="clinic-filters">
              <div className="clinic-search-wrap">
                <label htmlFor="clinic-search" className="visually-hidden">
                  Search clinic name, specialty, or city
                </label>
                <input
                  id="clinic-search"
                  type="search"
                  className="clinic-search"
                  placeholder="Search clinic, specialty, or city (e.g. Sinsang, Dermatology, Busan)..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <div className="filter-chips" role="group" aria-label="Filter clinics by specialty">
                {TOP_SPECIALTIES.filter((s) => countBySpec[s]).map((spec) => (
                  <button
                    key={spec}
                    type="button"
                    className={`chip ${selectedSpecialty === spec ? "chip-active" : ""}`}
                    aria-pressed={selectedSpecialty === spec}
                    onClick={() => setSelectedSpecialty(spec)}
                  >
                    {spec} <span className="chip-count">{countBySpec[spec]}</span>
                  </button>
                ))}
              </div>
            </div>

            {filtered.length === 0 ? (
              <p className="clinic-empty">No clinics matched "{query}". Try clearing your search or selecting All.</p>
            ) : viewMode === "carousel" ? (
              <div className="carousel-shell">
                <div className="carousel-nav-bar">
                  <span className="carousel-count">
                    Unlocked — showing <strong>{filtered.length}</strong> live root-domain clinic sites
                  </span>
                  <div className="carousel-arrows">
                    <button type="button" className="btn-icon" onClick={() => scrollTrack(-1)} aria-label="Scroll clinics left">
                      ←
                    </button>
                    <button type="button" className="btn-icon" onClick={() => scrollTrack(1)} aria-label="Scroll clinics right">
                      →
                    </button>
                  </div>
                </div>

                <div
                  className={`marquee-viewport ${isPaused ? "is-paused" : ""}`}
                  ref={trackRef}
                  tabIndex={0}
                  role="group"
                  aria-label="Clinic logos row"
                >
                  <div className="marquee-track">
                    {rowA.map((clinic) => (
                      <ClinicCard key={`a-${clinic.domain}-${clinic.name}`} clinic={clinic} />
                    ))}
                    {rowA.length >= 6 &&
                      rowA.map((clinic) => (
                        <span key={`adup-${clinic.domain}-${clinic.name}`} className="marquee-dup" aria-hidden="true">
                          <ClinicCard clinic={clinic} />
                        </span>
                      ))}
                  </div>
                  {rowB.length > 0 && (
                    <div className="marquee-track marquee-track-reverse">
                      {rowB.map((clinic) => (
                        <ClinicCard key={`b-${clinic.domain}-${clinic.name}`} clinic={clinic} />
                      ))}
                      {rowB.length >= 6 &&
                        rowB.map((clinic) => (
                          <span key={`bdup-${clinic.domain}-${clinic.name}`} className="marquee-dup" aria-hidden="true">
                            <ClinicCard clinic={clinic} />
                          </span>
                        ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="clinic-grid">
                {filtered.map((clinic) => (
                  <ClinicCard key={`g-${clinic.domain}-${clinic.name}`} clinic={clinic} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
