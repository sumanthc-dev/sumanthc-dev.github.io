import { m, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

const spring = { stiffness: 170, damping: 25 };

export function usePointerTilt(strength: number) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, spring);
  const rotateY = useSpring(y, spring);

  return {
    style: { rotateX, rotateY },
    onPointerMove(event: PointerEvent<HTMLElement>) {
      if (
        event.pointerType !== "mouse" ||
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      )
        return;

      const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
      if (!width || !height) return;
      x.set((0.5 - (event.clientY - top) / height) * strength);
      y.set(((event.clientX - left) / width - 0.5) * strength);
    },
    onPointerLeave() {
      x.set(0);
      y.set(0);
    },
  };
}

export const tiltTransform = (_: unknown, transform: string) =>
  `var(--pointer-transform, ${transform})`;

export function TiltPreview({
  children,
  className,
  decorative,
}: {
  children: ReactNode;
  className: string;
  decorative: boolean;
}) {
  const { style, onPointerMove, onPointerLeave } = usePointerTilt(12);
  return (
    <div
      className="tilt-preview"
      aria-hidden={decorative || undefined}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <m.div
        className={`project-visual ${className} pointer-tilt`}
        style={style}
        transformTemplate={tiltTransform}
      >
        {children}
      </m.div>
    </div>
  );
}
