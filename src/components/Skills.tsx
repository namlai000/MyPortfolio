import type { CSSProperties } from "react";

const CATEGORIES: { title: string; skills: string[]; delay?: string }[] = [
  {
    title: "Cloud & Platform",
    skills: [
      "Azure Functions",
      "Azure API Management",
      "Event Grid",
      "Logic Apps",
      "AWS",
      "Redis",
      "Azure Storage",
    ],
  },
  {
    title: "DevOps & Delivery",
    skills: [
      "CI/CD Pipelines",
      "Azure DevOps",
      "GitHub Actions",
      "Docker",
      "Kubernetes / AKS",
      "OpenShift",
      "Infrastructure as Code",
    ],
    delay: ".06s",
  },
  {
    title: "Languages & Frameworks",
    skills: ["C#", ".NET 10", "EF Core", "React", "SQL Server", "RabbitMQ"],
  },
  {
    title: "AI & Automation",
    skills: [
      "GitHub Copilot",
      "Claude",
      "Azure OpenAI",
      "Prompt Design",
      "Agentic Workflows",
    ],
    delay: ".06s",
  },
];

export default function Skills() {
  return (
    <section className="container section" id="skills">
      <div className="section-head reveal">
        <p className="eyebrow">SKILLS</p>
        <h2>The stack I build with.</h2>
        <p className="section-sub">
          Eight years of production experience, grouped by where it counts —
          cloud platforms, delivery tooling, languages, and applied AI.
        </p>
      </div>

      <div className="skills-grid">
        {CATEGORIES.map((category) => (
          <div
            className="skill-category reveal"
            key={category.title}
            style={category.delay ? ({ "--d": category.delay } as CSSProperties) : undefined}
          >
            <h3 className="skill-category-title">{category.title}</h3>
            <ul className="skill-list">
              {category.skills.map((skill) => (
                <li className="skill-badge" key={skill}>
                  <span className="skill-name">{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}