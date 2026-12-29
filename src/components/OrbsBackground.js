import { useEffect, useRef } from "react";

const COLORS = ["0,229,255", "47,123,255", "45,255,179"];
const LINK = 170;

/* A live "cluster": hexagon nodes, links between neighbours and data packets travelling them. */
export const OrbsBackground = () => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -999, y: -999 };
    let w, h, nodes, packets = [], frame;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.round((w * h) / 17000));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: 2 + Math.random() * 3,
        c: COLORS[i % COLORS.length],
      }));
      packets = [];
      if (still) draw();
    };

    const hexagon = (x, y, r) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i;
        ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a));
      }
      ctx.closePath();
    };

    const line = (a, b, style) => {
      ctx.strokeStyle = style;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > LINK) continue;
          line(a, b, `rgba(${a.c},${(1 - d / LINK) * 0.28})`);
          if (!still && packets.length < 26 && Math.random() < 0.0006) packets.push({ a, b, t: 0 });
        }
        const near = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (near < 220) line(a, mouse, `rgba(${a.c},${(1 - near / 220) * 0.7})`);
        hexagon(a.x, a.y, a.r + 1);
        ctx.fillStyle = `rgba(${a.c},0.75)`;
        ctx.fill();
      }
      packets.forEach((p) => {
        ctx.shadowBlur = 12;
        ctx.shadowColor = `rgb(${p.a.c})`;
        ctx.fillStyle = "#fff";
        ctx.fillRect(p.a.x + (p.b.x - p.a.x) * p.t - 2, p.a.y + (p.b.y - p.a.y) * p.t - 2, 4, 4);
        ctx.shadowBlur = 0;
      });
    };

    const tick = () => {
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      });
      packets = packets.filter((p) => (p.t += 0.012) < 1);
      draw();
      frame = requestAnimationFrame(tick);
    };

    const move = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    if (!still) frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas className="net-bg" ref={ref} aria-hidden="true" />;
};
