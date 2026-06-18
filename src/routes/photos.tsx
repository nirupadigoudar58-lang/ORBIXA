import { createFileRoute } from "@tanstack/react-router";
import { Upload, FolderOpen, Star } from "lucide-react";
import { PHOTOS } from "@/data/mock";

export const Route = createFileRoute("/photos")({
  head: () => ({
    meta: [
      { title: "Photos · ORBIXA" },
      { name: "description", content: "Cloud photo gallery and backup on Orbixa Cloud." },
      { property: "og:title", content: "Photos · ORBIXA" },
      { property: "og:description", content: "Your private cloud gallery." },
    ],
  }),
  component: Photos,
});

function Photos() {
  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Photos & Cloud</h1>
          <p className="text-sm text-muted-foreground">12.4 GB of 200 GB used · {PHOTOS.length} photos</p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium hover:bg-muted"><FolderOpen className="size-4" /> Albums</button>
          <button className="inline-flex items-center gap-2 rounded-full gradient-sunrise text-white px-4 py-2 text-sm font-semibold shadow-glow-orange"><Upload className="size-4" /> Upload</button>
        </div>
      </header>

      <section className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
        {PHOTOS.map((src, i) => (
          <div key={i} className="relative group rounded-xl overflow-hidden">
            <img src={src} alt="" className="w-full aspect-square object-cover group-hover:scale-105 transition" loading="lazy" />
            <button className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 transition rounded-full bg-black/40 text-white p-1.5 backdrop-blur"><Star className="size-3.5" /></button>
          </div>
        ))}
      </section>
    </div>
  );
}
