import { createFileRoute } from "@tanstack/react-router";
import { SectionLabel, SectionTitle } from "@/components/site/Section";
import hero from "@/assets/hero-rooftop.jpg";
import ambience from "@/assets/ambience-music.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Vrihi Skydeck" },
      { name: "description", content: "The story of Vrihi Skydeck — a rooftop sanctuary above Atal Path celebrating Bihari heritage and contemporary hospitality." },
      { property: "og:title", content: "About — Vrihi Skydeck" },
      { property: "og:description", content: "The story of Vrihi Skydeck, a rooftop restaurant in Patna." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="pt-32 pb-24">
      <section className="container-luxe grid gap-16 lg:grid-cols-2 items-center">
        <div>
          <SectionLabel>Our Story</SectionLabel>
          <SectionTitle className="mt-6">Rooted in <span className="italic text-gold-grad">rice.</span><br/>Reaching for the sky.</SectionTitle>
          <p className="mt-8 text-muted-foreground leading-relaxed">
            <em className="not-italic font-display text-foreground">Vrihi</em> is the Sanskrit word for rice — the
            quiet grain at the heart of every Bihari meal. We named our rooftop after it because everything we serve
            begins there: in memory, in soil, in family kitchens.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Twelve floors above Atal Path, our open kitchen blends slow-cooked Indian heritage with Indo-Chinese
            classics and a contemporary bar program. The view is the bonus.
          </p>
        </div>
        <img src={hero} loading="lazy" alt="Vrihi Skydeck rooftop" className="w-full aspect-[4/5] object-cover rounded-sm" />
      </section>

      <section className="container-luxe mt-24 grid gap-16 lg:grid-cols-2 items-center">
        <img src={ambience} loading="lazy" alt="Live music evening" className="order-2 lg:order-1 w-full aspect-[4/5] object-cover rounded-sm" />
        <div className="order-1 lg:order-2">
          <SectionLabel>Our Philosophy</SectionLabel>
          <SectionTitle className="mt-6">Hospitality as <span className="italic text-gold-grad">craft.</span></SectionTitle>
          <ul className="mt-10 space-y-8">
            {[
              { t: "Locally Sourced", d: "Spices from Bihar's haats, produce from nearby farms, fish from the rivers we grew up beside." },
              { t: "Inclusive by Design", d: "We are proudly LGBTQ+ friendly. Every guest is welcomed by name, never by assumption." },
              { t: "Trained, Not Scripted", d: "Our staff — Rakesh, Anjali, and the team — are mentored to read a room, not recite a menu." },
            ].map((x) => (
              <li key={x.t}>
                <h4 className="font-display text-xl">{x.t}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{x.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
