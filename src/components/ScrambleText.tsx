import { animate, hover } from "motion/react";
import { useEffect, useRef } from "react";

const characters = "{}[]<>/\\|#=+_01";

export default function ScrambleText({ children }: { children: string }) {
  const label = useRef<HTMLSpanElement>(null);
  const effect = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = label.current;
    const output = effect.current;
    const target = element?.parentElement;
    if (!element || !output || !target) return;

    let reset: (() => void) | undefined;
    const unbind = hover(target, () => {
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

      const letters = Array.from(children);
      let lastFrame = -1;
      const clear = () => {
        delete element.dataset.scrambling;
        output.textContent = "";
      };
      const animation = animate(0, 1, {
        duration: 0.42,
        ease: "linear",
        onUpdate(progress) {
          const frame = Math.floor(progress * Math.max(18, letters.length));
          if (frame === lastFrame) return;
          lastFrame = frame;
          element.dataset.scrambling = "";
          const revealed = Math.floor(progress * letters.length);
          output.textContent = letters
            .map((letter, index) => {
              if (index < revealed || /\s/u.test(letter)) return letter;
              return characters[(frame * 7 + index * 3) % characters.length];
            })
            .join("");
        },
        onComplete: clear,
      });
      reset = () => {
        animation.stop();
        clear();
      };
      return reset;
    });

    return () => {
      reset?.();
      unbind();
    };
  }, [children]);

  return (
    <span ref={label} className="scramble">
      <span className="scramble-label">{children}</span>
      <span ref={effect} className="scramble-effect" aria-hidden="true" />
    </span>
  );
}
