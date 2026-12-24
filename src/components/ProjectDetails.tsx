import { m, useReducedMotion } from "motion/react";
import { useState } from "react";
import { portfolio } from "../data/portfolio";

export default function ProjectDetails() {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const { areas } = portfolio.nurseio;

  return (
    <div className="project-explorer">
      <fieldset className="project-options" aria-label="Nurseio contributions">
        {areas.map((area, index) => (
          <button
            key={area.title}
            type="button"
            aria-pressed={active === index}
            aria-controls="project-description"
            onClick={() => setActive(index)}
          >
            {area.title}
          </button>
        ))}
      </fieldset>
      <div id="project-description" className="project-description" aria-live="polite">
        <m.p
          key={active}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
        >
          {areas[active].description}
        </m.p>
      </div>
    </div>
  );
}
