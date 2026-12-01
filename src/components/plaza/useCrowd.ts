import { useEffect, useRef, useState } from "react";
import type { Skin } from "./Character";

export type Agent = { id: string; skin: Skin; x: number; y: number; tx: number; ty: number; facing: "left" | "right"; moving: boolean; bubble?: string | undefined };

/** Y is weighted more for distance checks (depth is compressed). */
const Y_W = 1.8;
const SPEED = 18;
const NEAR = 14;

export function useCrowd(initial: Agent[]) {
  const ref = useRef(initial.map((a) => ({ ...a })));
  const [agents, setAgents] = useState(ref.current);
  useEffect(() => {
    let raf = 0, last = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      const a = ref.current;
      const before = a.map((p) => [p.x, p.y] as const);
      for (const p of a) {
        const dx = p.tx - p.x, dy = p.ty - p.y, d = Math.hypot(dx, dy);
        if (d > 0.3) { const m = Math.min(d, SPEED * dt); p.x += (dx / d) * m; p.y += (dy / d) * m; }
      }
      const me = a.find((p) => p.id === "me")!;
      a.forEach((p, i) => {
        const mv = Math.hypot(p.x - before[i]![0], p.y - before[i]![1]);
        p.moving = mv > 0.02;
        if (p.moving && Math.abs(p.x - before[i]![0]) > 0.01) p.facing = p.x < before[i]![0] ? "left" : "right";
      });
      // Auto look-at: idle characters turn to the nearest neighbour within range
      for (const p of a) {
        if (p.moving) continue;
        const others = a.filter((o) => o !== p && Math.hypot(o.x - p.x, (o.y - p.y) * Y_W) < NEAR);
        const pref = others.includes(me) ? me : others.sort((u, v) => Math.hypot(u.x - p.x, u.y - p.y) - Math.hypot(v.x - p.x, v.y - p.y))[0];
        if (pref && Math.abs(pref.x - p.x) > 0.5) p.facing = pref.x < p.x ? "left" : "right";
      }
      setAgents(a.map((p) => ({ ...p })));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const walkTo = (x: number, y: number) => { const me = ref.current.find((p) => p.id === "me")!; me.tx = x; me.ty = y; };
  return { agents, walkTo };
}
