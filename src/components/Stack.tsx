import { useEffect, useRef } from "react";
import { portfolio } from "../data/portfolio";

// Orthographic camera. Project each local XY plane at its own Z elevation.
// Extruding the projected outlines keeps the polished edges continuous at any yaw.
function draw(c: CanvasRenderingContext2D, yaw: number, pitch: number, gap: number) {
  const cos = Math.cos(yaw),
    sin = Math.sin(yaw),
    s = Math.sin(pitch),
    h = Math.cos(pitch);
  const radius = 39;
  const panel = new Path2D();
  panel.roundRect(-158, -158, 316, 316, radius);
  const extent = 119 * (Math.abs(cos) + Math.abs(sin)) + radius;
  const plane = (z: number) => {
    c.setTransform(c.canvas.width / 600, 0, 0, c.canvas.height / 600, 0, 0);
    c.translate(300, 303 - z * h);
  };
  const surface = (z: number) => {
    plane(z);
    c.transform(cos, s * sin, -sin, s * cos, 0, 0);
  };
  function gradient(x: number, y: number, u: number, v: number, colors: string[]) {
    const g = c.createLinearGradient(x, y, u, v);
    colors.forEach((color, i) => {
      g.addColorStop(i / (colors.length - 1), color);
    });
    return g;
  }
  const metal = [
    "#516470",
    "#ffffff",
    "#b9c9d2",
    "#f5faff",
    "#92a5b3",
    "#eff7ff",
    "#677c89",
    "#354754",
    "#bccbd4",
    "#788d98",
    "#fff",
    "#425465",
  ];
  const glass = [
    "#007377",
    "#d3ffff",
    "#34f4ed",
    "#00aaa9",
    "#66ffec",
    "#c2ffff",
    "#009390",
    "#00787b",
    "#31ded4",
    "#009599",
    "#baffff",
    "#00787d",
  ];
  function slab(z: number, depth: number, edge: string[], face: string[], alpha = 1) {
    plane(z);
    const g = gradient(-extent, 0, extent, 0, edge);
    const outline = new Path2D();
    const matrix = new DOMMatrix([cos, s * sin, -sin, s * cos, 0, 0]);
    outline.addPath(panel, matrix);
    // Fill the swept volume between the two parallel faces.
    c.save();
    c.globalAlpha = alpha;
    c.fillStyle = g;
    const volume = new Path2D();
    for (let d = 0; d <= depth; d += 2)
      volume.addPath(outline, new DOMMatrix().translate(0, d * h));
    c.fill(volume);
    c.restore();
    c.lineWidth = 1;
    c.translate(0, depth * h);
    c.strokeStyle = "#18384966";
    c.stroke(outline);
    plane(z);
    c.fillStyle = gradient(-160, -100, 140, 160, face);
    c.fill(outline);
    c.strokeStyle = "#ffffffed";
    c.lineWidth = 2;
    c.stroke(outline);
    surface(z);
  }
  function rim(size: number, color: string) {
    c.strokeStyle = color;
    c.lineWidth = 1.2;
    c.beginPath();
    c.roundRect(-size, -size, size * 2, size * 2, radius - 158 + size);
    c.stroke();
  }
  function shade() {
    const g = c.createRadialGradient(0, -20, 18, 0, -20, 183);
    g.addColorStop(0, "#002b39ac");
    g.addColorStop(1, "#00556300");
    c.fillStyle = g;
    c.fill(panel);
  }
  function traces() {
    c.save();
    for (let k = 0; k < 4; k++) {
      c.rotate(Math.PI / 2);
      for (let i = -7; i <= 7; i++) {
        const x = i * 13;
        c.strokeStyle = i % 3 ? "#eaffffad" : "#00fff2";
        c.lineWidth = 1.25;
        c.beginPath();
        c.moveTo(x * 0.6, 65);
        c.lineTo(x * 0.6, 90);
        c.lineTo(x, 114);
        c.lineTo(x, 139);
        c.stroke();
        c.fillStyle = "#efffff";
        c.beginPath();
        c.arc(x, 139, 2, 0, 7);
        c.fill();
      }
    }
    c.restore();
  }
  c.resetTransform();
  c.clearRect(0, 0, c.canvas.width, c.canvas.height);
  const base = -gap;
  slab(base - 10, 16, metal, ["#ffffff", "#7eabb8"]);
  slab(base - 5, 6, ["#162935", "#435d66", "#0b2533"], ["#152e37", "#385662"]);
  slab(base, 6, metal, ["#e9ffff", "#9abac5", "#efffff"]);
  rim(148, "#fff");
  surface(base + 1);
  c.fillStyle = "#32616e";
  for (let x = -14; x <= 14; x++)
    for (let y = -14; y <= 14; y++) {
      if (x * x + y * y > 355) continue;
      c.beginPath();
      c.arc(x * 9, y * 9, 1.55, 0, 7);
      c.fill();
    }
  shade();
  // Status lights inset in the front edge.
  surface(base - 17);
  if (cos > 0)
    for (let i = 0; i < 3; i++) {
      c.fillStyle = i === 0 ? "#00fff2" : "#263d48";
      c.beginPath();
      c.ellipse(-91 + i * 10, 158, 2.6, 4, 0, 0, 7);
      c.fill();
    }
  slab(-12, 10, glass, ["#adffffa6", "#00dfd9b5", "#23ffe6bb"], 0.8);
  traces();
  slab(4, 16, glass, ["#caffff99", "#00cbbca6", "#56fff1bd"], 0.74);
  rim(151, "white");
  rim(144, "#008889");
  traces();
  shade();
  slab(gap - 22, 8, metal, ["#deffff", "#6aa6af"]);
  slab(gap - 16, 6, ["#086369", "#6ffff9", "#00fbdc", "#145860"], ["#9ffffc", "#00eedd"]);
  slab(gap, 16, metal, ["#ffffff", "#f9fcff", "#d9e7ef", "#ffffff"]);
  rim(154, "#aabaC550");
  // Raised code insignia.
  const mark = new Path2D("M-43 -39 L-89 0 L-43 39 M43 -39 L89 0 L43 39 M16 -55 L-16 55");
  c.lineCap = "round";
  c.lineJoin = "round";
  c.lineWidth = 17;
  for (let d = -3; d <= 6; d++) {
    surface(gap + d);
    c.strokeStyle =
      d < 0
        ? "#23455726"
        : d === 6
          ? gradient(-90, -50, 90, 50, ["#304755", "#081723", "#354856"])
          : "#6d8995";
    c.stroke(mark);
  }
}
export default function Stack({ onFailure }: { onFailure: (failed: boolean) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      onFailure(true);
      return;
    }
    const context = ctx;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0,
      visible = false,
      yaw = 0.61,
      target = yaw,
      pitch = 0.58,
      angle = pitch,
      gap = 100,
      drag: number | undefined,
      scroll = 0;
    function render() {
      raf = 0;
      const spread = 100 + scroll * 30;
      yaw += (target - yaw) * 0.14;
      pitch += (angle - pitch) * 0.14;
      gap += (spread - gap) * 0.1;
      draw(context, yaw, pitch, gap);
      if (Math.abs(target - yaw) + Math.abs(angle - pitch) + Math.abs(spread - gap) > 0.001)
        request();
    }
    function request() {
      if (!raf && visible) raf = requestAnimationFrame(render);
    }
    function resize() {
      const size = Math.min(
        1450,
        Math.round(
          (canvas?.clientWidth || 600) *
            Math.min(devicePixelRatio, navigator.hardwareConcurrency <= 4 ? 1.25 : 2),
        ),
      );
      context.canvas.width = size;
      context.canvas.height = size;
      request();
    }
    function move(e: PointerEvent) {
      if (!visible || reduced.matches) return;
      if (drag !== undefined) {
        target += (e.clientX - drag) * 0.008;
        drag = e.clientX;
      } else if (e.pointerType === "mouse") {
        const rect = canvas?.getBoundingClientRect();
        if (!rect) return;
        target = 0.61 + (e.clientX - rect.left - rect.width / 2) * 0.00036;
        angle =
          0.58 +
          Math.max(-0.12, Math.min(0.12, (e.clientY - rect.top - rect.height / 2) * 0.00045));
      }
      request();
    }
    function down(e: PointerEvent) {
      canvas?.setPointerCapture(e.pointerId);
      drag = e.clientX;
    }
    function up() {
      drag = undefined;
      target = 0.61;
      angle = 0.58;
      request();
    }
    function onScroll() {
      if (!visible) return;
      scroll = reduced.matches ? 0 : Math.min(1, window.scrollY / window.innerHeight);
      request();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      onScroll();
    });
    observer.observe(canvas);
    const sizing = new ResizeObserver(resize);
    sizing.observe(canvas);
    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", onScroll);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("lostpointercapture", up);
    return () => {
      observer.disconnect();
      sizing.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", onScroll);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("lostpointercapture", up);
    };
  }, [onFailure]);
  return <canvas ref={ref} width="600" height="600" role="img" aria-label={portfolio.hero.art} />;
}
