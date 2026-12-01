import { createFileRoute } from "@tanstack/react-router";
import pano from "@/assets/plaza-elissa-pano.jpg";
import { ElissaGallery, WORLD_RATIO } from "@/components/plaza/ElissaGallery";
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
  head: () => ({ meta: [{ title: "Elissa Fan Plaza — Album 14" }, { name: "description", content: "The virtual fan plaza of Elissa, celebrating Album 14." }, { property: "og:title", content: "Elissa Fan Plaza — Album 14" }, { property: "og:description", content: "The virtual fan plaza of Elissa, celebrating Album 14." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Index,
});

function Index() {
  const { agents, walkTo } = useCrowd(START);
  const me = agents.find((p) => p.id === "me")!;
  // Camera: the world is wider than the screen and pans to keep the player centred.
  const cam = `clamp(calc(100vw - 100%), calc(50vw - ${me.x}%), 0px)`;
  return (
    <main className="relative h-dvh w-full overflow-hidden bg-background">
      <div id="world" className="plaza-camera absolute inset-y-0 left-0" style={{ width: `max(100vw, ${WORLD_RATIO * 100}dvh)`, translate: `${cam} 0` }}>
      <img src={pano} alt="Elissa fan plaza by the sea" className="absolute inset-0 h-full w-full object-cover" />
      <ElissaGallery />
      <h1 className="elissa-title pointer-events-none absolute left-1/2 top-[1.5%] -translate-x-1/2 text-center">
        <span className="elissa-name block">Elissa</span>
        <span className="elissa-album block">Album 14</span>
      </h1>
      {/* Characters layer: tap the floor to walk */}
      <div
        id="characters-layer"
        className="absolute inset-0"
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const x = ((e.clientX - r.left) / r.width) * 100, y = ((e.clientY - r.top) / r.height) * 100;
          if (y > 46) walkTo(x, y);
        }}
      >
        {agents.map((p) => (
          <Character key={p.id} skin={p.skin} name={p.id === "me" ? "Me" : p.id} x={p.x} y={p.y} facing={p.facing}
            action={p.moving ? "walk" : p.bubble ? "wave" : "idle"} selected={p.id === "me"} bubble={p.bubble} />
        ))}
      </div>
      </div>
      <div id="ui-layer" className="pointer-events-none absolute inset-0" />
    </main>
  );
}
