import { ArrowDown, ArrowDownRight, ArrowUpRight, MapPin, Rotate3d } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { lazy, Suspense, useState } from "react";
import { portfolio as p } from "../data/portfolio";
import ScrambleText from "./ScrambleText";
import "./Hero.css";

function Poster() {
  return <img className="poster" src={p.hero.poster} alt={p.hero.art} width={600} height={600} />;
}
const Stack = lazy(() => import("./Stack").catch(() => ({ default: Poster })));
export default function Hero() {
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const still =
    reduce ||
    failed ||
    navigator.hardwareConcurrency <= 2 ||
    !window.CanvasRenderingContext2D ||
    !window.ResizeObserver;
  const reveal = (delay: number) => ({
    initial: reduce ? (false as const) : { y: "110%" },
    animate: { y: 0 },
    transition: { duration: 0.78, delay, ease: [0.2, 0.78, 0.2, 1] as const },
  });
  return (
    <section id="home">
      <div className="wrap hero">
        <div className="copy">
          <div className="mask">
            <m.div className="role" {...reveal(0)}>
              {p.role}
            </m.div>
          </div>
          <div className="mask">
            <m.h1 {...reveal(0.065)}>
              {p.name.slice(0, -1)}
              <span>.</span>
            </m.h1>
          </div>
          <m.p
            initial={reduce ? false : { opacity: 0.85, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.2, 0.78, 0.2, 1] }}
          >
            {p.intro}
          </m.p>
          <div className="actions">
            <m.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="action"
              href="#projects"
            >
              {p.hero.work}
              <ArrowDownRight />
            </m.a>
            <a href="#contact">
              <ScrambleText>{p.hero.contact}</ScrambleText>
              <ArrowUpRight />
            </a>
          </div>
        </div>
        <m.div
          className="scene"
          initial={reduce ? false : { scale: 0.8, rotate: -9 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", damping: 23, stiffness: 88 }}
        >
          {still ? (
            <Poster />
          ) : (
            <Suspense fallback={<Poster />}>
              <Stack onFailure={setFailed} />
            </Suspense>
          )}
          {!still && (
            <small>
              <Rotate3d size={17} />
              {p.hero.rotate}
            </small>
          )}
        </m.div>
        <div className="baseline">
          <a href="#about">
            <ArrowDown size={17} />
            {p.hero.scroll}
          </a>
          <span>
            <MapPin size={16} />
            {p.location}
          </span>
        </div>
      </div>
    </section>
  );
}
