import { createFileRoute } from "@tanstack/react-router";
import landscape from "@/assets/plaza-landscape-clear.jpg";
import portrait from "@/assets/plaza-portrait-clear.jpg";
import { Character } from "@/components/plaza/Character";
import { useCrowd, type Agent } from "@/components/plaza/useCrowd";

const a = (id: string, skin: Agent["skin"], x: number, y: number, facing: Agent["facing"], bubble?: string): Agent =>
  ({ id, skin, x, y, tx: x, ty: y, facing, moving: false, bubble });
const START: Agent[] = [
  a("me", "boyBlack", 50, 62, "right"),
  a("girlBlack", "girlBlack", 68, 58, "left", "Hello! 💜"),
  // a small group standing together
  a("boyWhite", "boyWhite", 44, 84, "right"),
  a("girlPink", "girlPink", 54, 85, "left"),
];

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Fan Plaza" }, { name: "description", content: "Fan plaza" }] }),
  component: Index,
});

function Index() {
  const { agents, walkTo } = useCrowd(START);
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
          if (y > 25) walkTo(x, y);
        }}
      >
        {agents.map((p) => (
          <Character key={p.id} skin={p.skin} name={p.id === "me" ? "Me" : p.id} x={p.x} y={p.y} facing={p.facing}
            action={p.moving ? "walk" : p.bubble ? "wave" : "idle"} selected={p.id === "me"} bubble={p.bubble} />
        ))}
      </div>
      <div id="ui-layer" className="pointer-events-none absolute inset-0" />
    </main>
  );
}
