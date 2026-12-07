const STATS = [
  { value: "~60%", label: "shorter mailbox import time", note: "≈2.5× THROUGHPUT" },
  { value: "~40%", label: "faster API response times", note: "RAIL22 PLATFORM" },
  { value: "~50%", label: "less manual batch-job effort", note: "AI-ASSISTED WORKFLOWS" },
  { value: "~30%", label: "faster team task turnaround", note: "TEAM OF 10+" },
];

export default function Stats() {
  return (
    <section className="container" aria-label="Career highlights">
      <div className="stats reveal">
        {STATS.map((stat) => (
          <div className="stat" key={stat.note}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
            <small>{stat.note}</small>
          </div>
        ))}
      </div>
    </section>
  );
}