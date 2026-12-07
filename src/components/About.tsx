import type { CSSProperties } from "react";

export default function About() {
  return (
    <section className="container section" id="about">
      <div className="about-grid">
        <div className="about-main reveal">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2>
            Engineer by craft.
            <br />
            <span className="gradient-text">Curious by default.</span>
          </h2>
          <p>
            I'm a software engineering graduate from <strong>FPT University</strong>{" "}
            and a cloud engineer at <strong>FPT Software</strong>. I enjoy
            turning complex integration challenges into clear, reliable systems
            — and helping the people around me do their best work.
          </p>
          <p>
            I'm based in Vietnam, have worked <strong>on-site with Australian
            clients</strong>, and speak Vietnamese, English, and Chinese.
          </p>
        </div>

        <div className="about-side">
          <div className="card detail-card reveal">
            <span className="detail-label">EDUCATION</span>
            <strong>Bachelor of Software Engineering</strong>
            <div className="detail-sub">FPT University · 2015 — 2018</div>
          </div>

          <div className="card detail-card reveal" style={{ "--d": ".06s" } as CSSProperties}>
            <span className="detail-label">CERTIFICATIONS</span>
            <ul className="cert-list">
              <li>
                Claude Certified Associate — Foundations{" "}
                <small>CCAO-F · 2026</small>
              </li>
              <li>
                GitHub Certified: GitHub Copilot <small>GH-300 · 2026</small>
              </li>
              <li>
                Microsoft Certified: DevOps Engineer Expert{" "}
                <small>AZ-400 · 2019</small>
              </li>
              <li>
                Microsoft Certified: Azure Developer Associate{" "}
                <small>AZ-203 · 2019</small>
              </li>
              <li>Microsoft Certified: Azure AI Fundamentals <small>AI-900</small></li>
            </ul>
          </div>

          <div className="card detail-card reveal" style={{ "--d": ".12s" } as CSSProperties}>
            <span className="detail-label">LANGUAGES</span>
            <div className="lang-row">
              <strong>Vietnamese</strong>
              <span>NATIVE</span>
            </div>
            <div className="lang-row">
              <strong>English</strong>
              <span>PROFESSIONAL · TOEIC 915</span>
            </div>
            <div className="lang-row">
              <strong>Chinese</strong>
              <span>GENERAL PROFICIENCY</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}