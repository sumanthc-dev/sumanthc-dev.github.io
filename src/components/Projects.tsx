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
  const { extension, web, mobile } = p.projects;
  const reduce = useReducedMotion();
  return (
    <section id="projects">
      <h2>{p.headings.projects}</h2>
      {[extension, web, mobile].map((project) => (
        <article className="project" key={project.name}>
          <m.figure
            initial={reduce ? false : { clipPath: "inset(0 0 60% 0)" }}
            whileInView={{ clipPath: "inset(0 0 0% 0)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <TiltPreview className="" decorative={false}>
              <img loading="lazy" {...project.preview} alt={project.preview.alt} />
            </TiltPreview>
            {project.illustrative && <figcaption>{p.headings.preview}</figcaption>}
          </m.figure>
          <div>
            <small>{project.platform}</small>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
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
            {"downloadAvailable" in project
              ? Boolean(project.downloadAvailable) && (
                  <a download href={project.href}>
                    Download
                  </a>
                )
              : project.href && (
                  <a target="_blank" rel="noreferrer" href={project.href}>
                    View live app
                  </a>
                )}
          </div>
        </article>
      ))}
      <Diagram />
    </section>
  );
}
