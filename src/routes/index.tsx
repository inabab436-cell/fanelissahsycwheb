import { createFileRoute } from "@tanstack/react-router";
import landscape from "@/assets/plaza-landscape.jpg";
import portrait from "@/assets/plaza-portrait.jpg";
import { Character, useWalker, type Action, type Skin } from "@/components/plaza/Character";

type Npc = { skin: Skin; x: number; y: number; action: Action; facing: "left" | "right"; bubble?: string };
const NPCS: Npc[] = [
  { skin: "girlBlack", x: 68, y: 58, action: "wave", facing: "left", bubble: "Hello! 💜" },
  { skin: "boyWhite", x: 42, y: 86, action: "dance", facing: "right" },
  { skin: "girlPink", x: 56, y: 88, action: "dance", facing: "left" },
];

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Fan Plaza" }, { name: "description", content: "Fan plaza" }] }),
  component: Index,
});

function Index() {
  const me = useWalker({ x: 50, y: 62 });
  // Auto look-at: nearby characters turn toward each other
  const near = (n: Npc) => Math.hypot(n.x - me.pos.x, (n.y - me.pos.y) * 1.5) < 14;
  const face = (n: Npc): "left" | "right" => (near(n) ? (me.pos.x < n.x ? "left" : "right") : n.facing);
  const closest = NPCS.filter(near).sort((a, b) => Math.abs(a.x - me.pos.x) - Math.abs(b.x - me.pos.x))[0];
  const myFacing = !me.moving && closest ? (closest.x < me.pos.x ? "left" : "right") : me.facing;
  return (
    <main className="relative h-dvh w-full overflow-hidden bg-background">
      <picture>
        <source media="(orientation: portrait)" srcSet={portrait} />
        <img src={landscape} alt="Fan plaza" className="absolute inset-0 h-full w-full object-cover" />
      </picture>
      {/* Characters layer: tap the floor to walk */}
      <div
        id="characters-layer"
        className="absolute inset-0"
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const x = ((e.clientX - r.left) / r.width) * 100, y = ((e.clientY - r.top) / r.height) * 100;
          if (y > 25) me.walkTo(x, y);
        }}
      >
        <Character skin="boyBlack" name="Me" x={me.pos.x} y={me.pos.y} facing={myFacing} action={me.moving ? "walk" : "idle"} selected />
        {NPCS.map((n) => (
          <Character key={n.skin} skin={n.skin} x={n.x} y={n.y} action={near(n) && n.action === "dance" ? "idle" : n.action} facing={face(n)} bubble={n.bubble} />
        ))}
      </div>
      <div id="ui-layer" className="pointer-events-none absolute inset-0" />
    </main>
  );
}
