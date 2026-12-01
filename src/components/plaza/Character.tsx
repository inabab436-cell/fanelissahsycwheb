import { useEffect, useRef, useState } from "react";
import boyBlack from "@/assets/char-boy-black.png";
import girlBlack from "@/assets/char-girl-black.png";
import boyWhite from "@/assets/char-boy-white.png";
import girlPink from "@/assets/char-girl-pink.png";

export const SKINS = { boyBlack, girlBlack, boyWhite, girlPink } as const;
export type Skin = keyof typeof SKINS;
export type Action = "idle" | "walk" | "dance" | "wave";

const HIP = 0.63;

export type CharacterProps = {
  skin: Skin;
  /** Position in % of the scene (feet point). */
  x: number;
  y: number;
  action?: Action;
  facing?: "left" | "right";
  selected?: boolean;
  name?: string;
  bubble?: string | undefined;
};

/** 2D sprite character animated with CSS (no 3D). Size scales with depth (y). */
export function Character({ skin, x, y, action = "idle", facing = "right", selected, name, bubble }: CharacterProps) {
  const scale = 0.55 + (y / 100) * 0.6;
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-full"
      style={{ left: `${x}%`, top: `${y}%`, zIndex: Math.round(y * 10), height: `calc(24vmin * ${scale})` }}
    >
      {bubble && (
        <div className="absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap rounded-2xl bg-card px-3 py-1 text-sm font-semibold text-card-foreground shadow-md">
          {bubble}
        </div>
      )}
      {selected && <div className="plaza-ring absolute left-1/2 top-full h-[22%] w-[140%] -translate-x-1/2 -translate-y-1/2 rounded-[50%]" />}
      <div className="absolute left-1/2 top-full h-[8%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-foreground/30 blur-[2px]" />
      <div className="h-full" style={{ transform: facing === "left" ? "scaleX(-1)" : undefined }}>
        <div className={`plaza-${action} relative h-full origin-bottom`} style={{ animationDelay: `${-((x * 7 + y * 3) % 10) / 4}s` }}>
          {/* Cutout rig: same sprite sliced into torso + two legs */}
          <img src={SKINS[skin]} alt="" aria-hidden draggable={false} className="plaza-leg-l absolute inset-0 h-full w-auto max-w-none select-none"
            style={{ clipPath: `polygon(0 ${HIP * 100}%, 50% ${HIP * 100}%, 50% 100%, 0 100%)`, transformOrigin: `38% ${HIP * 100}%` }} />
          <img src={SKINS[skin]} alt="" aria-hidden draggable={false} className="plaza-leg-r absolute inset-0 h-full w-auto max-w-none select-none"
            style={{ clipPath: `polygon(50% ${HIP * 100}%, 100% ${HIP * 100}%, 100% 100%, 50% 100%)`, transformOrigin: `62% ${HIP * 100}%` }} />
          <img src={SKINS[skin]} alt={name ?? skin} draggable={false} className="plaza-torso relative h-full w-auto max-w-none select-none"
            style={{ clipPath: `inset(0 0 ${(1 - HIP - 0.02) * 100}% 0)`, transformOrigin: `50% ${HIP * 100}%` }} />
        </div>
      </div>
    </div>
  );
}

/** Moves a character toward a target at constant speed (% per second). */
export function useWalker(start: { x: number; y: number }, speed = 18) {
  const [pos, setPos] = useState(start);
  const [target, setTarget] = useState(start);
  const [facing, setFacing] = useState<"left" | "right">("right");
  const posRef = useRef(start);
  useEffect(() => {
    let raf = 0, last = performance.now();
    const step = (t: number) => {
      const dt = (t - last) / 1000; last = t;
      const p = posRef.current, dx = target.x - p.x, dy = target.y - p.y, d = Math.hypot(dx, dy);
      if (d < 0.3) { posRef.current = target; setPos(target); return; }
      const m = Math.min(d, speed * dt);
      posRef.current = { x: p.x + (dx / d) * m, y: p.y + (dy / d) * m };
      setPos(posRef.current);
      raf = requestAnimationFrame(step);
    };
    if (target.x !== posRef.current.x) setFacing(target.x < posRef.current.x ? "left" : "right");
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, speed]);
  const moving = Math.hypot(target.x - pos.x, target.y - pos.y) > 0.3;
  return { pos, moving, facing, walkTo: (x: number, y: number) => setTarget({ x, y }) };
}
