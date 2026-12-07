import type { CSSProperties, ReactNode } from "react";

const ICON_PROPS = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const CARDS: { title: string; text: string; icon: ReactNode; delay?: string }[] = [
  {
    title: "Cloud architecture",
    text: "Azure, AWS, serverless design, API platforms, and resilient integrations.",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M17.5 19a4.5 4.5 0 0 0 .42-8.98 6 6 0 0 0-11.7 1.62A3.5 3.5 0 0 0 6.5 19h11z" />
      </svg>
    ),
  },
  {
    title: "Platform & delivery",
    text: "CI/CD, infrastructure as code, containers, Kubernetes, and release automation.",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M12 2l8 4.5v9L12 20l-8-4.5v-9L12 2z" />
        <path d="M12 11l8-4.5M12 11v9M12 11L4 6.5" />
      </svg>
    ),
    delay: ".06s",
  },
  {
    title: "Performance & integration",
    text: "Scalable APIs, caching, async messaging, queue-based processing, and data flows.",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H12L13 2z" />
      </svg>
    ),
  },
  {
    title: "Technical leadership",
    text: "Guiding teams up to 10+, working directly with clients, and growing developers.",
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="9" cy="8" r="3.2" />
        <path d="M2.8 19c.7-3 3.2-4.8 6.2-4.8s5.5 1.8 6.2 4.8" />
        <circle cx="17.5" cy="9.5" r="2.4" />
        <path d="M16.2 14.6c2.6.1 4.4 1.6 5 4.4" />
      </svg>
    ),
    delay: ".06s",
  },
];

const TOOLBELT = [
  "Azure",
  "AWS",
  ".NET",
  "C#",
  "Docker",
  "AKS",
  "OpenShift",
  "RabbitMQ",
  "React",
  "SQL Server",
  "GitHub Copilot",
];

export default function Expertise() {
  return (
    <section className="container section" id="expertise">
      <div className="section-head reveal">
        <p className="eyebrow">WHAT I BRING</p>
        <h2>
          Good engineering is a <span className="gradient-text">team sport.</span>
        </h2>
        <p className="section-sub">
          From architecture and implementation to coaching and release, I help
          teams move from a hard problem to a system they can rely on.
        </p>
      </div>

      <div className="expertise-grid">
        {CARDS.map((card) => (
          <article
            className="card expertise-card reveal"
            key={card.title}
            style={card.delay ? ({ "--d": card.delay } as CSSProperties) : undefined}
          >
            <div className="expertise-icon" aria-hidden="true">
              {card.icon}
            </div>
            <div>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </div>
          </article>
        ))}

        <article className="card expertise-card expertise-card-wide reveal">
          <div className="expertise-icon" aria-hidden="true">
            <svg {...ICON_PROPS}>
              <path d="M12 3l1.9 5.6a2 2 0 0 0 1.5 1.5L21 12l-5.6 1.9a2 2 0 0 0-1.5 1.5L12 21l-1.9-5.6a2 2 0 0 0-1.5-1.5L3 12l5.6-1.9a2 2 0 0 0 1.5-1.5L12 3z" />
              <path d="M19 2.5v3M20.5 4h-3" />
            </svg>
          </div>
          <div>
            <h3>Applied AI engineering — not just tool usage</h3>
            <p>
              Prompt design, agentic workflows, and LLM-assisted development
              running inside real production teams. Claude Certified (CCAO-F)
              and GitHub Copilot certified (GH-300), with measured results:
              ~50% less manual effort and ~30% faster team delivery.
            </p>
          </div>
        </article>
      </div>

      <div className="toolbelt reveal">
        <span className="toolbelt-label">THE TOOLBELT</span>
        {TOOLBELT.map((tool) => (
          <span key={tool}>{tool}</span>
        ))}
      </div>
    </section>
  );
}