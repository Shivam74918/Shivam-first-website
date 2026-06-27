import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { X } from "lucide-react";
import { SectionLabel, SectionTitle } from "@/components/site/Section";
import hero from "@/assets/hero-rooftop.jpg";
import ambience from "@/assets/ambience-music.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import lollipop from "@/assets/dish-lollipop.jpg";
import tikka from "@/assets/dish-tikka.jpg";
import mojito from "@/assets/dish-mojito.jpg";
import gulab from "@/assets/dish-gulab.jpg";
import paneer from "@/assets/dish-paneer.jpg";
import sizzler from "@/assets/dish-sizzler.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Vrihi Skydeck" },
      { name: "description", content: "A visual journal of evenings on the Vrihi Skydeck — dishes, decor and the Patna skyline." },
      { property: "og:title", content: "Gallery — Vrihi Skydeck" },
      { property: "og:description", content: "A visual journal of evenings on the Vrihi Skydeck." },
      { property: "og:image", content: hero },
    ],
  }),
  component: Gallery,
});

const images = [
  { src: hero, span: "row-span-2", alt: "Rooftop string lights at dusk" },
  { src: lollipop, span: "", alt: "Chicken Lolly Pop" },
  { src: tikka, span: "", alt: "Tandoori Chicken Tikka" },
  { src: ambience, span: "row-span-2", alt: "Live music evening" },
  { src: mojito, span: "", alt: "Garden Mojito" },
  { src: g1, span: "", alt: "Candlelit table" },
  { src: paneer, span: "", alt: "Paneer Tikka" },
  { src: gulab, span: "", alt: "Gulab Jamun" },
  { src: sizzler, span: "row-span-2", alt: "Sizzler with steam" },
  { src: g2, span: "", alt: "String lights bokeh" },
];

function Gallery() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="pt-32 pb-24">
      <div className="container-luxe">
        <div className="max-w-2xl">
          <SectionLabel>Gallery</SectionLabel>
          <SectionTitle className="mt-6">A visual <span className="italic text-gold-grad">journal.</span></SectionTitle>
          <p className="mt-6 text-muted-foreground">Plates, places, moments. Click any image to expand.</p>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setOpen(img.src)}
              className={`relative overflow-hidden rounded-sm bg-charcoal group ${img.span}`}
            >
              <img
                src={img.src}
                loading="lazy"
                alt={img.alt}
                className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-ink/90 backdrop-blur-md p-6 animate-reveal"
          onClick={() => setOpen(null)}
        >
          <button className="absolute top-6 right-6 grid size-11 place-items-center rounded-full border border-border text-foreground hover:bg-accent" onClick={() => setOpen(null)} aria-label="Close">
            <X size={18} />
          </button>
          <img src={open} alt="Expanded" className="max-h-[88vh] max-w-[92vw] object-contain rounded-sm" />
        </div>
      )}
    </div>
  );
}
