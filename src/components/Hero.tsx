import { useEffect, useState } from "react";

const GREETING = "Hello, I'm";
const NAME = "Chou Tùng Đạt";

export default function Hero() {
  const [prefersReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [greeting, setGreeting] = useState(prefersReduced ? GREETING : "");
  const [name, setName] = useState(prefersReduced ? NAME : "");
  const [caretDone, setCaretDone] = useState(prefersReduced);

  // --- typed hero greeting (ported from the original static main.js) ---
  useEffect(() => {
    if (prefersReduced) return;

    let gi = 0;
    let ni = 0;
    const timers: number[] = [];

    const typeName = () => {
      if (ni <= NAME.length) {
        setName(NAME.slice(0, ni));
        ni += 1;
        timers.push(window.setTimeout(typeName, 85));
      } else {
        timers.push(window.setTimeout(() => setCaretDone(true), 900));
      }
    };

    const typeGreeting = () => {
      if (gi <= GREETING.length) {
        setGreeting(GREETING.slice(0, gi));
        gi += 1;
        timers.push(window.setTimeout(typeGreeting, 60));
      } else {
        timers.push(window.setTimeout(typeName, 320));
      }
    };

    timers.push(window.setTimeout(typeGreeting, 450));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [prefersReduced]);

  return (
    <section className="container" id="home">
      <div className="hero">
        <div className="hero-copy">
          <p className="hero-typed" aria-label={`Hello, I'm ${NAME}`}>
            <span className="typed-greeting" id="typed-greeting" aria-hidden="true">
              {greeting}
            </span>{" "}
            <span className="typed-name" id="typed-name" aria-hidden="true">
              {name}
            </span>
            <span
              className={`typed-caret${caretDone ? " done" : ""}`}
              id="typed-caret"
              aria-hidden="true"
            ></span>
          </p>

          <div className="hero-pill">
            <span className="status-dot"></span>
            CLOUD · DEVOPS · APPLIED AI — 8 YEARS
          </div>

          <h1>
            Cloud platforms.
            <br />
            AI-powered delivery.
            <br />
            <span className="gradient-text">Measurable impact.</span>
          </h1>

          <p className="hero-summary">
            For <strong>8 years</strong>, I've built cloud integrations and
            delivery platforms across <strong>Azure and AWS</strong>. I lead
            engineering teams and apply AI-assisted workflows to reduce
            repetitive work—with measurable gains in API performance and batch
            processing.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <span aria-hidden="true">↓</span>
            </a>
            <a className="button button-ghost" href="#contact">
              Get in touch
            </a>
          </div>

          <div className="hero-creds" aria-label="Certifications and English proficiency">
            <span className="hero-creds-label">CERTIFIED</span>
            <span>AZ-400</span>
            <span>AZ-203</span>
            <span>AI-900</span>
            <span>GH-300 · COPILOT</span>
            <span>CCAO-F · CLAUDE</span>
            <span>TOEIC 915</span>
          </div>

          <div className="hero-stack" aria-label="Core stack">
            <span>AZURE</span>
            <span>AWS</span>
            <span>.NET</span>
            <span>DOCKER</span>
            <span>K8S</span>
            <span>RABBITMQ</span>
            <span>AI WORKFLOWS</span>
          </div>
        </div>

        <div className="hero-visual">
          <div
            className="terminal"
            role="img"
            aria-label="Illustrative terminal showing a deployment pipeline going green"
          >
            <div className="terminal-bar">
              <span className="t-dot"></span>
              <span className="t-dot"></span>
              <span className="t-dot"></span>
              <span className="terminal-title">dat@platform — zsh</span>
            </div>
            <div className="terminal-body">
              <p className="t-line">
                <span className="t-prompt">➜</span>{" "}
                <span className="t-dir">~/platform</span>{" "}
                <span className="t-cmd">az deployment group create -f main.bicep</span>
              </p>
              <p className="t-line t-out">
                <span className="t-ok">✓</span> provisioned 14 resources ·
                production · 2m 04s
              </p>
              <p className="t-line">
                <span className="t-prompt">➜</span>{" "}
                <span className="t-dir">~/platform</span>{" "}
                <span className="t-cmd">git push origin main</span>
              </p>
              <p className="t-line t-out">
                <span className="t-ok">✓</span> ci: build → test → docker → deploy
              </p>
              <p className="t-line t-out">
                <span className="t-ok">✓</span> release v2.4.1 shipped · zero
                dropped requests
              </p>
              <p className="t-line t-status">
                <span className="status-dot"></span> all pipelines green ·
                99.98% uptime
              </p>
              <p className="t-line">
                <span className="t-prompt">➜</span>{" "}
                <span className="cursor" aria-hidden="true"></span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}