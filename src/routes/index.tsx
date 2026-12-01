import { createFileRoute } from "@tanstack/react-router";
import landscape from "@/assets/plaza-landscape.jpg";
import portrait from "@/assets/plaza-portrait.jpg";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Fan Plaza" }, { name: "description", content: "Fan plaza" }] }),
  component: Index,
});

function Index() {
  return (
    <main className="relative h-dvh w-full overflow-hidden bg-background">
      <picture>
        <source media="(orientation: portrait)" srcSet={portrait} />
        <img src={landscape} alt="Fan plaza" className="absolute inset-0 h-full w-full object-cover" />
      </picture>
      {/* Characters layer: position avatars here with absolute % coordinates */}
      <div id="characters-layer" className="absolute inset-0" />
      {/* UI layer: HUD, chat, buttons */}
      <div id="ui-layer" className="pointer-events-none absolute inset-0" />
    </main>
  );
}
