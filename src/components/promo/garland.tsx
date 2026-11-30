"use client";

import { useEffect, useRef, useState } from "react";

const COLORS = ["#fff1d0", "#ffb547", "#ff5a4f", "#ffc46b", "#7fd1a8"];

type Bulb = { x: number; y: number; angle: number; color: string; delay: number; dur: number };

/** Точки провислої гірлянди: дві «хвилі» дроту через усю ширину, лампочки через рівний крок. */
function layout(width: number): { wire: string; bulbs: Bulb[] } {
  const spans = width < 640 ? 2 : 3;
  const sag = width < 640 ? 34 : 52;
  const top = 6;
  const step = width < 640 ? 44 : 58;
  const span = width / spans;
  let wire = `M 0 ${top}`;
  const bulbs: Bulb[] = [];
  let k = 0;
  for (let s = 0; s < spans; s += 1) {
    const x0 = s * span;
    wire += ` Q ${x0 + span / 2} ${top + sag * 2} ${x0 + span} ${top}`;
    const count = Math.max(3, Math.round(span / step));
    for (let i = 1; i < count; i += 1) {
      const t = i / count;
      // Квадратична крива Безьє: y(t) = top + 2·sag·2t(1−t)/2 … нахил — похідна.
      const y = top + 2 * sag * t * (1 - t) * 2 * 0.5 * 2;
      const dy = 2 * sag * (1 - 2 * t) * 2 * 0.5 * 2;
      const angle = (Math.atan2(dy, span) * 180) / Math.PI;
      bulbs.push({
        x: x0 + t * span,
        y,
        angle,
        color: COLORS[k % COLORS.length],
        delay: ((k * 37) % 23) / 10,
        dur: 1.6 + ((k * 13) % 9) / 6,
      });
      k += 1;
    }
  }
  return { wire, bulbs };
}

/**
 * Гірлянда через верх hero. Лампочки мерехтять, а ті, що поруч із курсором, розгоряються сильніше.
 * Декоративна: aria-hidden, не перехоплює кліки.
 */
export function Garland() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    ro.observe(node);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node || !matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        node.querySelectorAll<SVGGElement>("[data-bulb]").forEach((bulb) => {
          const bx = rect.left + Number(bulb.dataset.x);
          const by = rect.top + Number(bulb.dataset.y);
          const near = Math.max(0, 1 - Math.hypot(event.clientX - bx, event.clientY - by) / 180);
          bulb.style.setProperty("--near", near.toFixed(3));
        });
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [width]);

  const { wire, bulbs } = width ? layout(width) : { wire: "", bulbs: [] };

  return (
    <div ref={ref} aria-hidden="true" className="garland pointer-events-none absolute inset-x-0 top-0 h-36 sm:h-44">
      {width ? (
        <svg width={width} height="100%" className="overflow-visible">
          <defs>
            <radialGradient id="bulb-glow">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.9" />
              <stop offset="40%" stopColor="currentColor" stopOpacity="0.28" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path d={wire} fill="none" stroke="rgb(255 230 190 / 0.22)" strokeWidth="1.2" />
          {bulbs.map((b, i) => (
            <g
              key={i}
              data-bulb
              data-x={b.x}
              data-y={b.y}
              transform={`translate(${b.x} ${b.y}) rotate(${b.angle})`}
              style={{ color: b.color, ["--d" as string]: `${b.delay}s`, ["--t" as string]: `${b.dur}s` }}
            >
              <circle className="bulb-glow" cx="0" cy="14" r="22" fill="url(#bulb-glow)" />
              <rect x="-2.5" y="0" width="5" height="5" rx="1" fill="#3a3a44" />
              <ellipse className="bulb" cx="0" cy="12" rx="4.6" ry="7.5" fill="currentColor" />
            </g>
          ))}
        </svg>
      ) : null}
    </div>
  );
}
