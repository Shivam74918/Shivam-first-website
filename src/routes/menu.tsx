import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { menu } from "@/lib/menu-data";
import { SectionLabel, SectionTitle } from "@/components/site/Section";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Vrihi Skydeck" },
      { name: "description", content: "Appetizers, tandoor, mains, desserts and craft mocktails — all priced ₹250–880. Explore the Vrihi Skydeck menu." },
      { property: "og:title", content: "Menu — Vrihi Skydeck" },
      { property: "og:description", content: "Appetizers, tandoor, mains, desserts and craft mocktails." },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [active, setActive] = useState(menu[0].id);
  const current = menu.find((c) => c.id === active)!;

  return (
    <div className="pt-32 pb-24">
      <div className="container-luxe">
        <div className="max-w-2xl">
          <SectionLabel>The Menu</SectionLabel>
          <SectionTitle className="mt-6">A journey from <span className="italic text-gold-grad">hearth</span> to skyline.</SectionTitle>
          <p className="mt-6 text-muted-foreground">
            Crafted in our open kitchen, paired with sunset views. Prices in INR.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-14 flex flex-wrap gap-2 border-b border-border">
          {menu.map((c) => {
            const isActive = c.id === active;
            return (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`relative px-5 py-3 text-xs uppercase tracking-[0.28em] transition ${
                  isActive ? "text-gold" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {c.label}
                {isActive && <span className="absolute left-0 right-0 -bottom-px h-px bg-gold" />}
              </button>
            );
          })}
        </div>

        <p className="mt-8 max-w-xl text-sm italic text-muted-foreground">{current.blurb}</p>

        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {current.items.map((d) => (
            <article key={d.name} className="group flex gap-5 items-start animate-reveal">
              <div className="size-24 shrink-0 overflow-hidden rounded-sm bg-charcoal">
                {d.image ? (
                  <img src={d.image} loading="lazy" alt={d.name} className="size-full object-cover transition-transform duration-700 group-hover:scale-110" />
                ) : (
                  <div className="size-full grid place-items-center font-display text-gold/50">V</div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-3">
                  <h3 className="font-display text-xl truncate">{d.name}</h3>
                  <span className="flex-1 border-b border-dashed border-border/70 translate-y-[-4px]" />
                  <span className="font-display text-gold-grad whitespace-nowrap">₹{d.price}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.desc}</p>
                {d.tag && (
                  <span className="mt-3 inline-block text-[10px] uppercase tracking-[0.24em] text-gold border border-gold/40 px-2 py-0.5">{d.tag}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
