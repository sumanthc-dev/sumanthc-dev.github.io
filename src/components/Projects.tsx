import { Database, Monitor, Server, Smartphone } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { portfolio as p } from "../data/portfolio";
import { TiltPreview } from "./PointerTilt";

function Diagram() {
  const { nodes, description, title } = p.architecture;
  return (
    <div className="diagram">
      <h3>{title}</h3>
      <p>{description}</p>
      <div role="img" aria-label={description} className="flow">
        {[Monitor, Smartphone, Server, Database].map((Icon, i) => (
          <div key={nodes[i]}>
            <Icon />
            {nodes[i]}
          </div>
        ))}
      </div>
    </div>
  );
}
export default function Projects() {
  const { extension, mobile } = p.projects;
  const reduce = useReducedMotion();
  return (
    <section id="projects">
      <h2>{p.headings.projects}</h2>
      {Object.entries(p.projects).map(([kind, project]) => (
        <article className="project" key={project.name}>
          <m.figure
            className="project-preview"
            initial={reduce ? false : { clipPath: "inset(0 0 60% 0)" }}
            whileInView={{ clipPath: "inset(0 0 0% 0)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <TiltPreview className={`project-fan project-fan--${kind}`} decorative={false}>
              {[project.preview, ...project.screenshots.slice(0, 2)].map((screenshot) => (
                <img key={screenshot.src} loading="lazy" {...screenshot} alt={screenshot.alt} />
              ))}
            </TiltPreview>
          </m.figure>
          <div>
            <small>{project.platform}</small>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            {project.stack && <small className="project-stack">{project.stack.join(" · ")}</small>}
            {[project.website, project.download].map(
              (link) =>
                link && (
                  <a
                    className="project-link"
                    href={link.href}
                    key={link.href}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor-accent
                  >
                    {link.label}
                  </a>
                ),
            )}
            {project === mobile && <p>{p.downloads.mobileNotice}</p>}
            {project === extension && (
              <details>
                <summary>{p.headings.guide}</summary>
                <ol>
                  {p.downloads.extensionSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </details>
            )}
            {project.features && (
              <details>
                <summary>{p.headings.features}</summary>
                <ul className="project-features">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </details>
            )}
            <details>
              <summary>{p.headings.screenshots}</summary>
              <div className="project-screenshots">
                {project.screenshots.map((screenshot) => (
                  <a
                    className="project-screenshot"
                    href={screenshot.src}
                    key={screenshot.src}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img loading="lazy" {...screenshot} alt="" />
                    {screenshot.alt}
                  </a>
                ))}
              </div>
            </details>
          </div>
        </article>
      ))}
      <Diagram />
    </section>
  );
}
