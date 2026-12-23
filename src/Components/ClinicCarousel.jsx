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

function ClinicLogo({ clinic }) {
  const [failed, setFailed] = useState(false);
  const initials = useMemo(() => {
    const words = clinic.name.replace(/[^a-zA-Z0-9\s]/g, "").split(/\s+/).filter(Boolean);
    if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
    return (words[0] || "CL").slice(0, 2).toUpperCase();
  }, [clinic.name]);

  // Deterministic pleasant hue from clinic name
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
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState("carousel"); // 'carousel' | 'grid'
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef(null);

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

  // Split clinics into 2 smooth opposing marquee rows for visual polish
  const rowA = useMemo(() => filtered.slice(0, Math.ceil(filtered.length / 2)), [filtered]);
  const rowB = useMemo(() => filtered.slice(Math.ceil(filtered.length / 2)), [filtered]);

  // Check system reduced motion default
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

  const countBySpec = useMemo(() => {
    const map = { All: clinicsData.length };
    clinicsData.forEach((c) => {
      map[c.specialty] = (map[c.specialty] || 0) + 1;
    });
    return map;
  }, []);

  return (
    <section
      id="clinics"
      className="section clinics-section"
      aria-roledescription="carousel"
      aria-label="Korean SaaS Clinic Clients"
    >
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">CloudHospital Inc. · Live Client Portfolio</p>
            <h2 className="section-title">
              {clinicsData.length}+ Live Korean Clinic Websites
            </h2>
            <p className="section-desc">
              Every logo below links directly to an active clinic website where I supported BI KPI dashboards, technical SEO audits, multilingual indexing, or AI-assisted CMS workflows.
            </p>
          </div>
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
        </div>

        {/* Search + Specialty Filters */}
        <div className="clinic-filters">
          <div className="clinic-search-wrap">
            <label htmlFor="clinic-search" className="visually-hidden">
              Search clinic name, specialty, or city
            </label>
            <input
              id="clinic-search"
              type="search"
              className="clinic-search"
              placeholder="Search clinic, specialty, or city (e.g. SNU Eye, Dermatology, Busan)..."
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
            {/* Manual Previous / Next controls for scrollable marquee */}
            <div className="carousel-nav-bar">
              <span className="carousel-count">
                Showing <strong>{filtered.length}</strong> clickable clinic sites — click any card to visit live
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

            {/* Dual-row smooth moving marquee */}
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
      </div>
    </section>
  );
}
