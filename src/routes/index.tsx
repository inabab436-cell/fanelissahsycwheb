import { createFileRoute } from "@tanstack/react-router";
import landscape from "@/assets/plaza-landscape.jpg";
import portrait from "@/assets/plaza-portrait.jpg";
import { Character, useWalker } from "@/components/plaza/Character";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Fan Plaza" }, { name: "description", content: "Fan plaza" }] }),
  component: Index,
});

function Index() {
  const me = useWalker({ x: 50, y: 62 });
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
        <Character skin="boyBlack" name="Me" x={me.pos.x} y={me.pos.y} facing={me.facing} action={me.moving ? "walk" : "idle"} selected />
        <Character skin="girlBlack" x={68} y={58} action="wave" facing="left" bubble="Hello! 💜" />
        <Character skin="boyWhite" x={42} y={86} action="dance" />
        <Character skin="girlPink" x={56} y={88} action="dance" facing="left" />
      </div>
      <div id="ui-layer" className="pointer-events-none absolute inset-0" />
    </main>
  );
}
