import { ArrowUp, ArrowUpRight, Menu, X } from "lucide-react";
import {
  domAnimation,
  LazyMotion,
  MotionConfig,
  m,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import CursorAccent from "./components/CursorAccent";
import Hero from "./components/Hero";
import ProjectDetails from "./components/ProjectDetails";
import Projects from "./components/Projects";
import { Button } from "./components/ui/button";
import { navigation, portfolio as p } from "./data/portfolio";
import "./App.css";

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section"));
    function update() {
      const last = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(
        last
          ? "contact"
          : (sections.filter((el) => el.getBoundingClientRect().top <= innerHeight * 0.32).at(-1)
              ?.id ?? "home"),
      );
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    function close() {
      setOpen(false);
    }
    function closeOutside(event: Event) {
      if (
        event.target instanceof Node &&
        !button.current?.closest("header")?.contains(event.target)
      )
        close();
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        button.current?.focus();
      }
    }
    window.addEventListener("focusin", closeOutside);
    window.addEventListener("pointerdown", closeOutside);
    window.addEventListener("keydown", handleEscape);
    window.addEventListener("hashchange", close);
    return () => {
      window.removeEventListener("focusin", closeOutside);
      window.removeEventListener("pointerdown", closeOutside);
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("hashchange", close);
    };
  }, [open]);
  return (
    <header>
      <div className="wrap bar">
        <a className="brand" href="#home" data-cursor-accent>
          <img width="36" height="36" src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" />
          {p.name}
        </a>
        <Button
          className="menu"
          ref={button}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="links"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
        <nav id="links" aria-label="Main navigation" data-open={open}>
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              data-cursor-accent
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
              {id === "contact" && <ArrowUpRight size={17} />}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
function Experience() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  const reduce = useReducedMotion();
  return (
    <section ref={ref} id="experience" className="split">
      <h2>{p.headings.experience}</h2>
      <div className="timeline">
        <m.div className="progress" style={{ scaleY: reduce ? 1 : scrollYProgress }} />
        {p.jobs.map((job) => (
          <article key={job.company}>
            <small>{job.dates}</small>
            <h3>{job.company}</h3>
            <strong>
              {p.role}
              {job.location && ` · ${job.location}`}
            </strong>
            <p>{job.summary}</p>
            {job.contributions ? (
              job.contributions.map((text) => <p key={text}>{text}</p>)
            ) : (
              <ProjectDetails />
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
function Skills() {
  return (
    <section id="skills">
      <h2>{p.headings.skills}</h2>
      {[...p.professionalSkills, { title: p.headings.tools, technologies: p.portfolioTools }].map(
        ({ title, technologies }) => (
          <div className="skill split" key={title}>
            <h3>{title}</h3>
            <ul>
              {technologies.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ),
      )}
    </section>
  );
}
export default function App() {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <CursorAccent />
        <a className="skip" href="#home">
          Skip to content
        </a>
        <Header />
        <main>
          <Hero />
          <div className="wrap">
            <section id="about" className="split">
              <h2>{p.headings.about}</h2>
              <div>
                <p>{p.about}</p>
                <h3>{p.headings.education}</h3>
                {p.education.map(({ degree, dates, school }) => (
                  <div className="degree" key={degree}>
                    <small>{dates}</small>
                    <strong>{degree}</strong>
                    {school}
                  </div>
                ))}
              </div>
            </section>
            <Experience />
            <Projects />
            <Skills />
          </div>
          <section id="contact">
            <m.img
              className="echo"
              width={600}
              height={600}
              src={p.hero.poster}
              alt=""
              loading="lazy"
              initial={{ rotate: 0 }}
              whileInView={{ rotate: -14 }}
              transition={{ duration: 1.1 }}
            />
            <div className="wrap">
              <h2>{p.headings.contact}</h2>
              <a href={p.emailHref} data-cursor-accent>
                {p.email}
                <ArrowUpRight />
              </a>
              <ul className="contact-links">
                {p.socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      className="contact-profile"
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor-accent
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </main>
        <footer className="wrap">
          <span>
            © {new Date().getFullYear()} {p.name}
          </span>
          <a href="#home">
            Back to top <ArrowUp size={18} />
          </a>
        </footer>
      </MotionConfig>
    </LazyMotion>
  );
}
