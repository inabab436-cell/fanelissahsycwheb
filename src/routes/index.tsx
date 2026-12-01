import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { TransformComponent, TransformWrapper, type ReactZoomPanPinchRef } from "react-zoom-pan-pinch";
import { Focus, Minus, Plus } from "lucide-react";
import panorama from "@/assets/plaza-pearl-panorama.png.asset.json";
import { Button } from "@/components/ui/button";
import { PhotoDecor } from "@/components/plaza/PhotoDecor";
import { floorPoint, followPosition } from "@/components/plaza/camera";
import { Character } from "@/components/plaza/Character";
import { useCrowd, type Agent } from "@/components/plaza/useCrowd";

const a = (id: string, skin: Agent["skin"], x: number, y: number, facing: Agent["facing"], bubble?: string): Agent =>
  ({ id, skin, x, y, tx: x, ty: y, facing, moving: false, bubble });
const START: Agent[] = [
  a("me", "boyBlack", 50, 72, "right"),
  a("girlBlack", "girlBlack", 68, 70, "left", "Hello! 💜"),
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
  const camera = useRef<ReactZoomPanPinchRef>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const [size, setSize] = useState({ width: 1280, height: 720 });
  const [following, setFollowing] = useState(true);
  const worldWidth = Math.max(size.width, size.height * 16 / 9);
  const worldHeight = worldWidth * 9 / 16;
  const me = agents.find((agent) => agent.id === "me");
  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setSize({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const control = camera.current;
    if (!control || !following || !me) return;
    const position = followPosition(size.width, size.height, worldWidth, worldHeight, control.state.scale, me.x, me.y);
    void control.setTransform(position.x, position.y, control.state.scale, 0);
  }, [following, me?.x, me?.y, size, worldWidth, worldHeight]);
  return (
    <main className="plaza-viewport relative h-dvh w-full overflow-hidden" ref={viewport}>
      <TransformWrapper ref={camera} minScale={1} maxScale={2.4} initialScale={1} centerOnInit
        doubleClick={{ disabled: true }} wheel={{ step: 0.08 }}
        onPanningStart={() => setFollowing(false)} onPinchStart={() => setFollowing(false)} onWheelStart={() => setFollowing(false)}>
        <TransformComponent wrapperStyle={{ width: "100%", height: "100%" }} contentStyle={{ width: worldWidth, height: worldHeight }}>
          <div className="relative h-full w-full" id="plaza-world">
          <img src={panorama.url} alt="ساحة إليسا اللؤلؤية أمام البحر" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full select-none" />
          <PhotoDecor />
      <div
        id="characters-layer"
        className="absolute inset-0"
        onPointerDown={(e) => { gesture.current = { x: e.clientX, y: e.clientY }; }}
        onPointerUp={(e) => {
          const start = gesture.current;
          gesture.current = null;
          if (!start || Math.hypot(e.clientX - start.x, e.clientY - start.y) > 7) return;
          const r = e.currentTarget.getBoundingClientRect();
          if ((e.clientY - r.top) / r.height < 0.59) return;
          const point = floorPoint(e.clientX, e.clientY, r);
          walkTo(point.x, point.y);
          setFollowing(true);
        }}
      >
        {agents.map((p) => (
          <Character key={p.id} skin={p.skin} name={p.id === "me" ? "Me" : p.id} x={p.x} y={p.y} facing={p.facing}
            action={p.moving ? "walk" : p.bubble ? "wave" : "idle"} selected={p.id === "me"} bubble={p.bubble} />
        ))}
      </div>
          </div>
        </TransformComponent>
      </TransformWrapper>
      <div id="ui-layer" className="pointer-events-none absolute inset-0">
        <h1 className="elissa-name absolute left-6 top-5">Elissa</h1>
        <p className="elissa-album absolute right-6 top-7">Album 14</p>
        <div className="plaza-camera-controls pointer-events-auto absolute bottom-5 right-5 flex gap-1">
          <Button variant="ghost" size="icon" title="تقريب" aria-label="تقريب" onClick={() => { setFollowing(false); void camera.current?.zoomIn(); }}><Plus /></Button>
          <Button variant="ghost" size="icon" title="إبعاد" aria-label="إبعاد" onClick={() => { setFollowing(false); void camera.current?.zoomOut(); }}><Minus /></Button>
          <Button variant="ghost" size="icon" title="تتبع شخصيتي" aria-label="تتبع شخصيتي" aria-pressed={following} onClick={() => setFollowing(true)}><Focus /></Button>
        </div>
      </div>
    </main>
  );
}
