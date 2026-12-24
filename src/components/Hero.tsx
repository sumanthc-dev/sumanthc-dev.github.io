import { ArrowDownRight, ArrowUpRight, Mail, X } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useState } from "react";
import { portfolio } from "../data/portfolio";
import { tiltTransform, usePointerTilt } from "./PointerTilt";
import ScrambleText from "./ScrambleText";
import "./Hero.css";

function ContactDial() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const { style, onPointerMove, onPointerLeave } = usePointerTilt(22);

  return (
    <div
      className="contact-scene"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      data-open={open}
    >
      <div className="contact-perspective">
        <m.div
          className="contact-tilt pointer-tilt"
          style={style}
          transformTemplate={tiltTransform}
        >
          <m.button
            type="button"
            className="contact-dial"
            aria-label={open ? "Close contact details" : "Open contact details"}
            aria-expanded={open}
            aria-controls="hero-contact-details"
            animate={{ rotateY: reduced ? 0 : open ? 360 : 0 }}
            transition={{ type: "spring", stiffness: 105, damping: 19 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setOpen(!open)}
          >
            <svg className="dial-ring" viewBox="0 0 300 300" aria-hidden="true">
              <defs>
                <path
                  id="contact-ring"
                  d="M 150,150 m -123,0 a 123,123 0 1,1 246,0 a 123,123 0 1,1 -246,0"
                />
              </defs>
              <text textLength="768">
                <textPath href="#contact-ring">
                  LET’S CONNECT　＋　{portfolio.location.toUpperCase()}　＋　LET’S CONNECT　＋　
                  {portfolio.location.toUpperCase()}　＋　
                </textPath>
              </text>
            </svg>
            <span className="dial-face" aria-hidden="true">
              {open ? <X strokeWidth={1.5} /> : <Mail strokeWidth={1.5} />}
            </span>
          </m.button>
        </m.div>
      </div>
      <div id="hero-contact-details" className="dial-details">
        <AnimatePresence initial={false}>
          {open && (
            <m.a
              className="dial-email"
              href={portfolio.emailHref}
              initial={{ opacity: 0, y: reduced ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              {portfolio.email} <ArrowUpRight size={16} aria-hidden="true" />
            </m.a>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero-story shell" aria-labelledby="hero-heading">
      <div className="story-copy">
        <p className="metadata story-role">
          {portfolio.role} <span>{portfolio.location}</span>
        </p>
        <h1 id="hero-heading">{portfolio.name}</h1>
        <p className="story-intro">{portfolio.intro}</p>
        <div className="actions">
          <m.a className="action action-primary" href="#projects" whileTap={{ scale: 0.96 }}>
            <ScrambleText>View Work</ScrambleText> <ArrowDownRight size={18} aria-hidden="true" />
          </m.a>
          <m.a className="action action-secondary" href="#contact" whileTap={{ scale: 0.96 }}>
            <ScrambleText>Get in Touch</ScrambleText> <ArrowUpRight size={18} aria-hidden="true" />
          </m.a>
        </div>
      </div>
      <ContactDial />
    </section>
  );
}
