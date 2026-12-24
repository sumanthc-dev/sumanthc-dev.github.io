import { useEffect, useRef } from "react";

export default function CursorAccent() {
  const accent = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = accent.current;
    const media = window.matchMedia?.(
      "(any-pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!element || !media) return;

    const hide = () => element.removeAttribute("data-visible");

    const move = (event: PointerEvent) => {
      if (
        !media.matches ||
        event.pointerType !== "mouse" ||
        event.buttons ||
        !(event.target instanceof Element && event.target.closest("[data-cursor-accent]"))
      ) {
        hide();
        return;
      }

      element.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      if (!element.hasAttribute("data-visible")) element.setAttribute("data-visible", "");
    };

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    document.addEventListener("pointerdown", hide);
    window.addEventListener("scroll", hide, { passive: true, capture: true });
    window.addEventListener("blur", hide);
    media.addEventListener("change", hide);

    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      document.removeEventListener("pointerdown", hide);
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("blur", hide);
      media.removeEventListener("change", hide);
    };
  }, []);

  return <span aria-hidden="true" className="cursor-accent" ref={accent} />;
}
