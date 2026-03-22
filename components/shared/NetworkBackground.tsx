"use client";

import { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface NetworkBackgroundProps {
  className?: string;
  nodeCount?: number;
}

/* ─────────────────────────────────────────────────────────
 *  Font Awesome brain icon (512 × 512, front-view, two lobes).
 *  Used as Path2D for outline rendering + hit-testing.
 *  License: CC BY 4.0 / Font Awesome Free
 * ───────────────────────────────────────────────────────── */
const BRAIN_SVG_D =
  "M184 0c30.9 0 56 25.1 56 56V456c0 30.9-25.1 56-56 56c-28.9 0-52.7-21.9-55.7-50.1c-5.2 1.4-10.7 2.1-16.3 2.1c-35.3 0-64-28.7-64-64c0-7.4 1.3-14.6 3.6-21.2C21.4 367.4 0 338.2 0 304c0-31.9 18.7-59.5 45.8-72.3C37.1 220.8 32 207 32 192c0-30.7 21.6-56.3 50.4-62.6C80.8 123.9 80 118 80 112c0-29.9 20.6-55.1 48.3-62.1C131.3 21.9 155.1 0 184 0zM328 0c28.9 0 52.6 21.9 55.7 49.9c27.8 7 48.3 32.1 48.3 62.1c0 6-.8 11.9-2.4 17.4c28.8 6.2 50.4 31.9 50.4 62.6c0 15-5.1 28.8-13.8 39.7C493.3 244.5 512 272.1 512 304c0 34.2-21.4 63.4-51.6 74.8c2.3 6.6 3.6 13.8 3.6 21.2c0 35.3-28.7 64-64 64c-5.6 0-11.1-.7-16.3-2.1c-3 28.2-26.8 50.1-55.7 50.1c-30.9 0-56-25.1-56-56V56c0-30.9 25.1-56 56-56z";

/* ─────────────────────────────────────────────────────────
 *  Neural pathways — spread across BOTH lobes, reaching
 *  all edges. Coordinates in 512 × 512 brain space.
 * ───────────────────────────────────────────────────────── */

// Left lobe pathways (x ≈ 20–220)
const LEFT_PATHS: number[][][] = [
  // Central spine (inner edge, full height)
  [[200,55],[198,130],[195,210],[192,290],[190,370],[192,440],[195,480]],
  // Upper-left radiating outward
  [[198,80],[170,55],[140,35],[115,30],[90,50],[78,80]],
  [[198,130],[165,105],[130,85],[100,78],[78,95]],
  // Mid-left radiating outward
  [[195,190],[155,175],[115,168],[78,172],[48,192],[35,215]],
  [[195,250],[150,240],[108,235],[68,245],[38,268],[22,300]],
  [[192,310],[148,308],[105,315],[68,332],[40,355],[28,375]],
  // Lower-left radiating outward
  [[192,380],[158,385],[125,395],[95,405],[68,398],[52,380]],
  [[192,440],[168,455],[140,468],[115,465],[95,452]],
  // Cross-connections (vertical links within left lobe)
  [[115,30],[108,78],[78,172],[68,245],[68,332],[95,405]],
  [[78,80],[48,192],[38,268],[40,355],[52,380]],
  // Inner arcs
  [[200,55],[195,130],[195,210],[195,290],[192,370],[195,480]],
];

// Right lobe pathways (mirror left around x = 256)
const RIGHT_PATHS: number[][][] = LEFT_PATHS.map((path) =>
  path.map(([x, y]) => [512 - x, y])
);

const ALL_PATHS = [...LEFT_PATHS, ...RIGHT_PATHS];

/* Interpolate along a polyline at t ∈ [0, 1] */
function lerpPath(path: number[][], t: number): { x: number; y: number } {
  const n = path.length - 1;
  const f = t * n;
  const i = Math.min(Math.floor(f), n - 1);
  const frac = f - i;
  return {
    x: path[i][0] + (path[i + 1][0] - path[i][0]) * frac,
    y: path[i][1] + (path[i + 1][1] - path[i][1]) * frac,
  };
}

/* ───────── Pulse type ───────── */
interface Pulse {
  pathIdx: number;
  t: number;
  speed: number;
  forward: boolean;
  rgb: string;
  intensity: number;
}

const COLORS = [
  "99, 102, 241",   // ADAM purple
  "129, 140, 248",  // light purple
  "167, 139, 250",  // soft violet
  "99, 102, 241",   // ADAM purple
];

/* ═══════════════════════════════════════════════════════════
 *  Component
 * ═══════════════════════════════════════════════════════════ */

export function NetworkBackground({
  className,
  nodeCount: _nc = 80,
}: NetworkBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let w = 0;
    let h = 0;
    let ox = 0;
    let oy = 0;
    let sc = 1;

    let brainPath: Path2D | null = null;
    const pulses: Pulse[] = [];

    // Glow nodes at all pathway junctions
    const glowNodes: { x: number; y: number; glow: number }[] = [];

    function resize() {
      const rect = canvas!.parentElement?.getBoundingClientRect();
      if (!rect) return;
      w = rect.width;
      h = rect.height;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      canvas!.style.width = `${w}px`;
      canvas!.style.height = `${h}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Scale brain to fill ~75% of container
      sc = Math.min(w / 512, h / 512) * 0.78;
      ox = (w - 512 * sc) / 2;
      oy = (h - 512 * sc) / 2;

      // Build Path2D for brain outline
      brainPath = new Path2D();
      const m = new DOMMatrix();
      m.translateSelf(ox, oy);
      m.scaleSelf(sc, sc);
      const raw = new Path2D(BRAIN_SVG_D);
      brainPath.addPath(raw, m);

      // Build glow nodes (deduplicated)
      glowNodes.length = 0;
      const seen = new Set<string>();
      for (const path of ALL_PATHS) {
        for (const pt of path) {
          const key = `${pt[0]},${pt[1]}`;
          if (!seen.has(key)) {
            seen.add(key);
            glowNodes.push({
              x: ox + pt[0] * sc,
              y: oy + pt[1] * sc,
              glow: 0,
            });
          }
        }
      }
    }

    function spawnPulse() {
      const pathIdx = Math.floor(Math.random() * ALL_PATHS.length);
      const forward = Math.random() > 0.5;
      pulses.push({
        pathIdx,
        t: forward ? 0 : 1,
        speed: 0.002 + Math.random() * 0.005,
        forward,
        rgb: COLORS[Math.floor(Math.random() * COLORS.length)],
        intensity: 0.5 + Math.random() * 0.4,
      });
    }

    function init() {
      resize();
      pulses.length = 0;
      // Seed pulses across all pathways
      const count = Math.floor(ALL_PATHS.length * 0.5);
      for (let i = 0; i < count; i++) {
        const pathIdx = Math.floor(Math.random() * ALL_PATHS.length);
        const forward = Math.random() > 0.5;
        pulses.push({
          pathIdx,
          t: Math.random(),
          speed: 0.002 + Math.random() * 0.005,
          forward,
          rgb: COLORS[Math.floor(Math.random() * COLORS.length)],
          intensity: 0.5 + Math.random() * 0.4,
        });
      }
    }

    init();
    let spawnTimer = 0;

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);

      // ── Draw brain outline (very subtle) ──
      if (brainPath) {
        ctx.save();
        ctx.fillStyle = "rgba(99, 102, 241, 0.025)";
        ctx.fill(brainPath);
        ctx.strokeStyle = "rgba(99, 102, 241, 0.22)";
        ctx.lineWidth = 1.6;
        ctx.stroke(brainPath);
        ctx.restore();
      }

      // ── Draw pathway wires (very dim) ──
      ctx.save();
      ctx.translate(ox, oy);
      ctx.scale(sc, sc);
      ctx.strokeStyle = "rgba(99, 102, 241, 0.035)";
      ctx.lineWidth = 0.8 / sc;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (const path of ALL_PATHS) {
        ctx.beginPath();
        ctx.moveTo(path[0][0], path[0][1]);
        for (let i = 1; i < path.length; i++) {
          if (i < path.length - 1) {
            const mx = (path[i][0] + path[i + 1][0]) / 2;
            const my = (path[i][1] + path[i + 1][1]) / 2;
            ctx.quadraticCurveTo(path[i][0], path[i][1], mx, my);
          } else {
            ctx.lineTo(path[i][0], path[i][1]);
          }
        }
        ctx.stroke();
      }

      // ── Draw junction dots (very dim) ──
      const dotSeen = new Set<string>();
      for (const path of ALL_PATHS) {
        for (const pt of path) {
          const key = `${pt[0]},${pt[1]}`;
          if (!dotSeen.has(key)) {
            dotSeen.add(key);
            ctx.beginPath();
            ctx.arc(pt[0], pt[1], 1.5 / sc, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(99, 102, 241, 0.08)";
            ctx.fill();
          }
        }
      }
      ctx.restore();

      // ── Animate pulses (screen space) ──
      if (!reduced) {
        const toRemove: number[] = [];

        for (let i = 0; i < pulses.length; i++) {
          const p = pulses[i];
          const path = ALL_PATHS[p.pathIdx];

          p.t += p.forward ? p.speed : -p.speed;

          if (p.t > 1 || p.t < 0) {
            // Light up endpoint node
            const endPt = p.forward ? path[path.length - 1] : path[0];
            const ex = ox + endPt[0] * sc;
            const ey = oy + endPt[1] * sc;
            for (const gn of glowNodes) {
              const dx = gn.x - ex;
              const dy = gn.y - ey;
              if (dx * dx + dy * dy < 30) {
                gn.glow = Math.min(1, gn.glow + 0.6);
                break;
              }
            }

            // Try to chain to a connected pathway
            if (Math.random() < 0.7) {
              const endKey = `${endPt[0]},${endPt[1]}`;
              const candidates: { idx: number; atStart: boolean }[] = [];
              for (let j = 0; j < ALL_PATHS.length; j++) {
                if (j === p.pathIdx) continue;
                const pp = ALL_PATHS[j];
                if (`${pp[0][0]},${pp[0][1]}` === endKey)
                  candidates.push({ idx: j, atStart: true });
                if (
                  `${pp[pp.length - 1][0]},${pp[pp.length - 1][1]}` === endKey
                )
                  candidates.push({ idx: j, atStart: false });
              }
              if (candidates.length > 0) {
                const pick =
                  candidates[Math.floor(Math.random() * candidates.length)];
                pulses[i] = {
                  pathIdx: pick.idx,
                  t: pick.atStart ? 0 : 1,
                  speed: 0.002 + Math.random() * 0.005,
                  forward: pick.atStart,
                  rgb: p.rgb,
                  intensity: p.intensity * (0.85 + Math.random() * 0.15),
                };
                continue;
              }
            }
            toRemove.push(i);
            continue;
          }

          // Compute screen position
          const pos = lerpPath(path, p.t);
          const px = ox + pos.x * sc;
          const py = oy + pos.y * sc;

          // Trail
          const trailT = p.forward
            ? Math.max(0, p.t - 0.12)
            : Math.min(1, p.t + 0.12);
          const tpos = lerpPath(path, trailT);
          const tx = ox + tpos.x * sc;
          const ty = oy + tpos.y * sc;

          const { rgb, intensity: inten } = p;

          // Soft outer glow
          const glowR = 12 * sc;
          const g1 = ctx.createRadialGradient(px, py, 0, px, py, glowR);
          g1.addColorStop(0, `rgba(${rgb}, ${0.35 * inten})`);
          g1.addColorStop(0.4, `rgba(${rgb}, ${0.08 * inten})`);
          g1.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.beginPath();
          ctx.arc(px, py, glowR, 0, Math.PI * 2);
          ctx.fillStyle = g1;
          ctx.fill();

          // Bright core
          const coreR = 2.5 * sc;
          const g2 = ctx.createRadialGradient(px, py, 0, px, py, coreR);
          g2.addColorStop(0, `rgba(255, 255, 255, ${0.7 * inten})`);
          g2.addColorStop(0.5, `rgba(${rgb}, ${0.6 * inten})`);
          g2.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.beginPath();
          ctx.arc(px, py, coreR, 0, Math.PI * 2);
          ctx.fillStyle = g2;
          ctx.fill();

          // Trail
          const lg = ctx.createLinearGradient(tx, ty, px, py);
          lg.addColorStop(0, `rgba(${rgb}, 0)`);
          lg.addColorStop(1, `rgba(${rgb}, ${0.3 * inten})`);
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(px, py);
          ctx.strokeStyle = lg;
          ctx.lineWidth = 1.5 * sc;
          ctx.lineCap = "round";
          ctx.stroke();
        }

        // Remove dead pulses (reverse)
        for (let i = toRemove.length - 1; i >= 0; i--) {
          pulses.splice(toRemove[i], 1);
        }

        // Spawn new pulses to keep it alive
        spawnTimer++;
        if (spawnTimer > 12) {
          spawnTimer = 0;
          const target = Math.floor(ALL_PATHS.length * 0.45);
          while (pulses.length < target) {
            spawnPulse();
          }
        }
      }

      // ── Draw glowing nodes ──
      for (const gn of glowNodes) {
        if (gn.glow > 0.01) {
          gn.glow *= 0.94;

          const gr = ctx.createRadialGradient(
            gn.x, gn.y, 0,
            gn.x, gn.y, 14 * sc
          );
          gr.addColorStop(0, `rgba(99, 102, 241, ${gn.glow * 0.35})`);
          gr.addColorStop(0.4, `rgba(99, 102, 241, ${gn.glow * 0.1})`);
          gr.addColorStop(1, "rgba(99, 102, 241, 0)");
          ctx.beginPath();
          ctx.arc(gn.x, gn.y, 14 * sc, 0, Math.PI * 2);
          ctx.fillStyle = gr;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(gn.x, gn.y, (1.5 + gn.glow * 2) * sc, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(180, 190, 255, ${gn.glow * 0.5})`;
          ctx.fill();
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    rafRef.current = requestAnimationFrame(draw);

    const onResize = () => init();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className={cn("bg-grid-mask", className)}>
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
