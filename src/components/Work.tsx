import type { CSSProperties, ReactNode } from "react";

type Project = {
  index: string;
  period: string;
  title: string;
  role: string;
  desc: ReactNode;
  note?: ReactNode;
  metric?: { value: string; label: string };
  tags: string[];
  delay?: string;
  featured?: boolean;
};

const PROJECTS: Project[] = [
  {
    index: "01 / EMAIL IMPORT MIGRATION",
    period: "SEP—DEC 2026",
    title: "Mailbox import, re-engineered",
    role: "TECHNICAL LEAD · TEAM OF 4 · AWS",
    desc: (
      <>
        Replaced a serial PHP import application with a{" "}
        <strong>parallel, asynchronous .NET 10 pipeline</strong> using Channels
        and EF Core that processes mailboxes concurrently instead of one at a
        time.
      </>
    ),
    note: (
      <>
        Retired the legacy stack—closing every known CVE—moved mailbox access to
        OAuth 2.0, stored secrets in AWS Parameter Store, and enabled Dependabot
        scanning. Used agentic Claude workflows to analyze the PHP code and
        draft the C# port.
      </>
    ),
    tags: ["C#", ".NET 10", "MailKit", "EF Core", "Channels", "OAuth 2.0", "AWS"],
    featured: true,
  },
  {
    index: "02 / BLUESCOPE CLOUD DELIVERY",
    period: "JUL 2023—PRESENT",
    title: "Cloud delivery at scale",
    role: "CLOUD DEVELOPER · TECHNICAL LEAD · TEAM OF 10+",
    desc: (
      <>
        Lead a 10+ person offshore team delivering Azure applications—from build
        through client testing to production release—with every task documented
        in the team wiki.
      </>
    ),
    note: <>Introduced Claude and GitHub Copilot agents into the team's development workflow.</>,
    metric: {
      value: "~30%",
      label: "shorter task turnaround with AI-assisted team workflows",
    },
    tags: ["Azure Functions", "API Apps", "RabbitMQ", "Docker", "ARM"],
    delay: ".05s",
  },
  {
    index: "03 / MAINFRAME INTEGRATION",
    period: "AUG 2022—JUN 2023",
    title: "Connecting cloud to mainframe",
    role: "CLOUD DEVELOPER · TECHNICAL LEAD · TEAM OF 2+",
    desc: (
      <>
        Architected a queue-based bridge delivering files from RabbitMQ into
        ISSD and MQ mainframes, with API Apps handing heavy processing to Azure
        Functions instead of blocking requests.
      </>
    ),
    note: (
      <>
        Containerized services for Red Hat OpenShift and built the Azure DevOps
        build and release pipelines.
      </>
    ),
    tags: ["Azure Functions", "RabbitMQ", "Docker", "OpenShift"],
    delay: ".1s",
  },
  {
    index: "04 / RAIL22 API PLATFORM",
    period: "JUN 2020—MAY 2022",
    title: "Faster APIs, by design",
    role: "CLOUD DEVELOPER · TECHNICAL LEAD · TEAM OF 10+",
    desc: (
      <>
        Designed private API Apps behind Azure API Management, with Event Grid
        and Logic Apps for event-driven flows. Gathered requirements on-site
        with the client in Australia.
      </>
    ),
    metric: {
      value: "~40%",
      label:
        "faster API responses via Redis caching, autoscale rules, and async processing",
    },
    tags: ["Redis", "Event Grid", "API Management", "Logic Apps"],
  },
  {
    index: "05 / PRINT & DOCUMENT WORKFLOW",
    period: "MAY—AUG 2022",
    title: "Print workflow, simplified",
    role: "CLOUD DEVELOPER · TECHNICAL LEAD · TEAM OF 2+",
    desc: (
      <>
        Designed a serverless SFTP-to-Storage-to-PDF pipeline with Azure
        Functions, Logic Apps and ConvertAPI, and built a React print-request
        portal.
      </>
    ),
    note: (
      <>
        Exposed private APIs through API Management and created the Azure DevOps
        deployment pipelines.
      </>
    ),
    tags: ["Azure Functions", "React", "API Management", "ConvertAPI"],
    delay: ".05s",
  },
  {
    index: "06 / C99 MODERNIZATION",
    period: "SEP—DEC 2025",
    title: "Modernizing a legacy platform",
    role: "SOFTWARE ENGINEER · DEVOPS ENGINEER · TEAM OF 5+",
    desc: (
      <>
        Upgraded the C99 platform's frameworks and code stack to their latest
        versions, verified and tested the upgraded system, then released it to
        AWS production.
      </>
    ),
    tags: ["AWS", "GitHub", "Rally"],
  },
  {
    index: "07 / AI-ASSISTED ENGINEERING",
    period: "2025—2026",
    title: "AI workflows for engineering teams",
    role: "PROMPT DESIGN · AGENTIC WORKFLOW AUTOMATION",
    desc: (
      <>
        Designed prompts and agentic workflows that automate repetitive batch
        jobs, team development tasks, and PHP-to-C# migration analysis.
      </>
    ),
    metric: {
      value: "~50%",
      label: "less manual effort on batch jobs · ~30% faster team turnaround",
    },
    tags: ["Prompt design", "Claude", "GitHub Copilot", "Azure OpenAI"],
    delay: ".05s",
  },
];

const FEATURED_METRICS = [
  { value: "~60%", label: "shorter batch import time vs. the PHP version" },
  { value: "2.5×", label: "import throughput on the new pipeline" },
  { value: "0", label: "known CVEs left after retiring the legacy stack" },
];

function ProjectCard({ project }: { project: Project }) {
  const style = project.delay
    ? ({ "--d": project.delay } as CSSProperties)
    : undefined;
  const revealClass = `card project${project.featured ? " project-featured" : ""} reveal`;

  return (
    <article className={revealClass} style={style}>
      {project.featured ? (
        <>
          <div>
            <div className="project-top">
              <span className="project-index">{project.index}</span>
              <span className="project-period">{project.period}</span>
            </div>
            <h3>{project.title}</h3>
            <p className="project-role">{project.role}</p>
            <p className="project-desc">{project.desc}</p>
            {project.note && <p className="project-note">{project.note}</p>}
            <div className="tag-list">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
          <div className="featured-metrics">
            {FEATURED_METRICS.map((m) => (
              <div className="fm" key={m.value}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="project-top">
            <span className="project-index">{project.index}</span>
            <span className="project-period">{project.period}</span>
          </div>
          <h3>{project.title}</h3>
          <p className="project-role">{project.role}</p>
          <p className="project-desc">{project.desc}</p>
          {project.note && <p className="project-note">{project.note}</p>}
          {project.metric && (
            <div className="project-metric">
              <strong>{project.metric.value}</strong>
              <span>{project.metric.label}</span>
            </div>
          )}
          <div className="tag-list">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </>
      )}
    </article>
  );
}

export default function Work() {
  return (
    <section className="container section" id="work">
      <div className="section-head reveal">
        <p className="eyebrow">SELECTED WORK · FPT SOFTWARE · 2018—PRESENT</p>
        <h2>
          Engineering that <span className="gradient-text">moves numbers.</span>
        </h2>
        <p className="section-sub">
          Projects I've led and delivered across cloud platforms, system
          modernization, performance, and AI-assisted workflows.
        </p>
      </div>

      <div className="projects">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.index} project={project} />
        ))}
      </div>
    </section>
  );
}