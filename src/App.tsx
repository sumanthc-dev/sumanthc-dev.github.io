import { ArrowUp, ArrowUpRight } from "lucide-react";
import { domAnimation, LazyMotion, MotionConfig, m, useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";
import Hero from "./components/Hero";
import ProjectDetails from "./components/ProjectDetails";
import Projects from "./components/Projects";
import ScrambleText from "./components/ScrambleText";
import { navigation, portfolio } from "./data/portfolio";
import "./App.css";

function Header() {
  return (
    <header id="top" className="site-header">
      <div className="shell header-inner">
        <a className="wordmark" href="#top">
          {portfolio.name}
        </a>
        <nav aria-label="Main navigation">
          <ul className="nav-list">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`}>
                  <ScrambleText>{label}</ScrambleText>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function SocialLinks() {
  return portfolio.socialLinks.map(({ label, href }) => (
    <a key={label} className="text-link" href={href}>
      {label} <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  ));
}

function About() {
  return (
    <div className="section section-split">
      <div className="about-heading">
        <h2 id="about-heading">About</h2>
        <div className="education">
          <h3>Education</h3>
          <ul>
            {portfolio.education.map(({ degree, school, dates }) => (
              <li key={degree}>
                <div>
                  <strong>{degree}</strong>
                  <p>{school}</p>
                </div>
                <span className="metadata">{dates}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="about-lead">{portfolio.about}</p>
    </div>
  );
}

function Experience() {
  const { nurseio } = portfolio;
  return (
    <div className="section section-split experience">
      <h2 id="experience-heading">Experience</h2>
      <ol className="timeline">
        {portfolio.jobs.map((job) => (
          <li key={job.company}>
            <p className="metadata">
              {job.dates}
              {job.location && ` / ${job.location}`}
            </p>
            <h3>{job.company}</h3>
            <p className="job-role">{portfolio.role}</p>
            <p>{job.summary}</p>
            {job.contributions ? (
              <details className="job-details">
                <summary>Selected Contributions</summary>
                <ul>
                  {job.contributions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
            ) : (
              <article className="case-study" aria-labelledby="nurseio-heading">
                <div className="case-header">
                  <div>
                    <p className="metadata">{nurseio.domain}</p>
                    <h4 id="nurseio-heading">{nurseio.name}</h4>
                    <p>{nurseio.summary}</p>
                  </div>
                  <dl className="metrics" aria-label="Nurseio platform scale">
                    {nurseio.metrics.map(({ value, label }) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <ProjectDetails />
                <p className="metadata case-stack">{nurseio.stack.join(" / ")}</p>
              </article>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Skills() {
  return (
    <div className="section section-split">
      <h2 id="skills-heading">Skills</h2>
      <div className="skills">
        <h3>Professional Experience</h3>
        <dl className="skills-list">
          {portfolio.professionalSkills.map(({ title, technologies }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{technologies.join(", ")}</dd>
            </div>
          ))}
        </dl>
        <h3>Personal Projects</h3>
        <p>{portfolio.portfolioTools.join(", ")}</p>
      </div>
    </div>
  );
}

const panels = {
  projects: Projects,
  experience: Experience,
  about: About,
  skills: Skills,
  contact: Contact,
};
const panelOrder = ["projects", "experience", "about", "skills", "contact"] as const;

function Contact() {
  return (
    <div className="contact-inner">
      <h2 id="contact-heading">Get in Touch</h2>
      <m.a className="contact-email" href={portfolio.emailHref} whileTap={{ scale: 0.97 }}>
        {portfolio.email} <ArrowUpRight size={24} aria-hidden="true" />
      </m.a>
      <SocialLinks />
    </div>
  );
}

function subscribeToPanel(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

function currentPanel() {
  return panelOrder.find((id) => window.location.hash === `#${id}`) ?? "projects";
}

function PortfolioExplorer() {
  const panel = useSyncExternalStore(subscribeToPanel, currentPanel, () => "projects" as const);
  const reduced = useReducedMotion();
  const Panel = panels[panel];

  return (
    <section className="portfolio-explorer shell" aria-label="Explore portfolio">
      {panelOrder.map((id) => (
        <span key={id} id={id} className="panel-anchor" />
      ))}
      <nav className="panel-nav" aria-label="Portfolio views">
        {panelOrder.map((id) => (
          <m.a
            key={id}
            href={`#${id}`}
            aria-current={panel === id ? "location" : undefined}
            whileTap={{ scale: 0.96 }}
          >
            <ScrambleText>{navigation.find((item) => item.id === id)?.label ?? id}</ScrambleText>
          </m.a>
        ))}
      </nav>
      <m.div
        key={panel}
        className="panel-content"
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        <Panel />
      </m.div>
    </section>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          <Hero />
          <PortfolioExplorer />
        </main>
        <footer className="shell footer">
          <span>
            {portfolio.name} <span className="footer-location">/ {portfolio.location}</span>
          </span>
          <a className="text-link" href="#top">
            Back to Top <ArrowUp size={16} aria-hidden="true" />
          </a>
        </footer>
      </LazyMotion>
    </MotionConfig>
  );
}
