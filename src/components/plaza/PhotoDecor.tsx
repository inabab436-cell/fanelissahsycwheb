import close from "@/assets/elissa-horse-close.png.asset.json";
import red from "@/assets/elissa-red.png.asset.json";
import rose from "@/assets/elissa-rose-horse.jpg.asset.json";
import sea from "@/assets/elissa-seaside.jpg.asset.json";
import black from "@/assets/elissa-black-horse.jpg.asset.json";

const photos = [
  { asset: close, className: "plaza-photo-close", alt: "إليسا مع الحصان الأبيض" },
  { asset: red, className: "plaza-photo-red", alt: "إليسا بالفستان الأحمر" },
  { asset: rose, className: "plaza-photo-rose", alt: "إليسا على الحصان بجانب البحر" },
  { asset: sea, className: "plaza-photo-sea", alt: "إليسا أمام البحر" },
  { asset: black, className: "plaza-photo-black", alt: "إليسا بالأسود على الحصان الأبيض" },
];

export function PhotoDecor() {
  return <div className="pointer-events-none absolute inset-0" id="photo-decor">
    {photos.map(({ asset, className, alt }) => <div key={asset.asset_id} className={`plaza-photo ${className}`}><img src={asset.url} alt={alt} draggable={false} /></div>)}
  </div>;
}