import gaze from "@/assets/elissa-gaze.jpg";
import navy from "@/assets/elissa-navy.jpg";
import touch from "@/assets/elissa-touch.jpg";
import pinkshore from "@/assets/elissa-pinkshore.jpg";
import seated from "@/assets/elissa-seated.jpg";
import silver from "@/assets/elissa-silver.jpg";
import plaid from "@/assets/elissa-plaid.jpg";
import red from "@/assets/elissa-red.jpg";
import white from "@/assets/elissa-white.jpg";
import blackshore from "@/assets/elissa-blackshore.jpg";

/** World aspect (width / height) of the panoramic plaza image. */
export const WORLD_RATIO = 3168 / 1344;

type Shape = "moon" | "arch" | "slice" | "wave";
type Piece = { src: string; shape: Shape; x: number; bottom: number; h: number; ar: number; tilt?: number; pos?: string };

// Order chosen so neighbours never share pose, outfit colour or backdrop.
// x is % of world width; bottom/h are % of world height; ar = width/height of the crop.
const PIECES: Piece[] = [
  { src: gaze, shape: "moon", x: 5, bottom: 22, h: 15, ar: 1, pos: "50% 30%" },
  { src: navy, shape: "arch", x: 13, bottom: 36.5, h: 24, ar: 0.55 },
  { src: touch, shape: "moon", x: 21, bottom: 25, h: 13, ar: 1, pos: "50% 50%" },
  { src: pinkshore, shape: "wave", x: 30, bottom: 32.5, h: 17, ar: 1.8 },
  { src: seated, shape: "moon", x: 41, bottom: 24, h: 14, ar: 1, pos: "50% 35%" },
  { src: silver, shape: "arch", x: 50, bottom: 31.5, h: 20, ar: 0.62 },
  { src: plaid, shape: "slice", x: 60, bottom: 32, h: 23, ar: 0.5, tilt: -1 },
  { src: red, shape: "slice", x: 70, bottom: 32.5, h: 23, ar: 0.42, tilt: 1 },
  { src: white, shape: "arch", x: 80, bottom: 35, h: 24, ar: 0.55 },
  { src: blackshore, shape: "wave", x: 90, bottom: 36, h: 15, ar: 1.6 },
];

/** Real artist photos (unaltered pixels) shaped as moonlit sails rising behind the plaza wall, with soft floor reflections. */
export function ElissaGallery() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {PIECES.map((p) => {
        const w = (p.h * p.ar) / WORLD_RATIO;
        const box = { left: `${p.x - w / 2}%`, width: `${w}%`, rotate: p.tilt ? `${p.tilt}deg` : undefined };
        const img = <img src={p.src} alt="" className="h-full w-full object-cover" style={{ objectPosition: p.pos ?? "50% 20%" }} />;
        return (
          <div key={p.src}>
            <div className={`elissa-piece elissa-${p.shape} absolute`} style={{ ...box, height: `${p.h}%`, top: `${p.bottom - p.h}%` }}>{img}</div>
            {p.shape !== "moon" && (
              <div className={`elissa-reflect elissa-${p.shape} absolute`} style={{ ...box, height: `${p.h * 0.45}%`, top: `${p.bottom + 9}%` }}>{img}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
