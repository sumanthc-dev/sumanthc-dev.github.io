import { portfolio } from "../data/portfolio";
export default function ProjectDetails() {
  const n = portfolio.nurseio;
  return (
    <div className="nurse">
      <h4>
        {n.name} · {n.domain}
      </h4>
      <p>{n.summary}</p>
      <div className="metrics">
        {n.metrics.map((metric) => (
          <div key={metric.label}>
            <strong>{metric.value}</strong>
            {metric.label}
          </div>
        ))}
      </div>
      {n.areas.map((area) => (
        <p key={area.title}>
          <b>{area.title}. </b>
          {area.description}
        </p>
      ))}
      <small>{n.stack.join(" · ")}</small>
    </div>
  );
}
