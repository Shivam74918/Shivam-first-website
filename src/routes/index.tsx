import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Star, Phone, MapPin, Sparkles, Music2, Heart } from "lucide-react";
import hero from "@/assets/hero-rooftop.jpg";
import ambience from "@/assets/ambience-music.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import { featured } from "@/lib/menu-data";
import { SectionLabel, SectionTitle } from "@/components/site/Section";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vrihi Skydeck — Rooftop Fine Dining in Patna" },
      { name: "description", content: "Elevated Indian and Chinese cuisine on a Patna rooftop. Reserve a candlelit table above Atal Path." },
      { property: "og:title", content: "Vrihi Skydeck — Rooftop Fine Dining in Patna" },
      { property: "og:description", content: "Elevated Indian and Chinese cuisine on a Patna rooftop." },
      { property: "og:image", content: hero },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[100svh] flex items-end overflow-hidden">
        <img
          src={hero}
          alt="Rooftop dining at Vrihi Skydeck at dusk with string lights and Patna skyline"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/30 to-transparent" />

        <div className="container-luxe relative z-10 pb-24 pt-32 md:pb-32">
          <div className="max-w-3xl animate-reveal">
            <SectionLabel>Atal Path · PafdubfisdUhfgvweoreugvdistna</SectionLabel>
            <h1 className="mt-6 font-display text-5xl md:text-7xl lg:text-[88px] leading-[0.95] text-balance">
              Supper beneath <br className="hidden md:block" />
              the <span className="italic text-gold-grad">Bihari</span> sky.
            </h1>
            <p className="mt-8 max-w-xl text-base md:text-lg leading-relaxed text-muted-foreground">
              A rooftop sanctuary where slow-cooked Indian heritage meets the quiet glamour
              of a candlelit evening, twelve floors above the city.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/reservations"
                className="group inline-flex items-center gap-3 rounded-sm bg-gold px-7 py-4 text-xs font-medium uppercase tracking-[0.28em] text-primary-foreground shadow-[var(--shadow-gold)] hover:brightness-110 transition"
              >
                Reserve a Table
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/menu"
                className="inline-flex items-center gap-3 rounded-sm border border-border px-7 py-4 text-xs font-medium uppercase tracking-[0.28em] text-foreground hover:bg-accent transition"
              >
                Explore the Menu
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-xs uppercase tracking-[0.24em] text-muted-foreground">
              <span className="inline-flex items-center gap-2 text-gold">
                <Star size={14} className="fill-gold" /> 4.5 · 1,568 reviews
              </span>
              <span>Open until 11:00 PM</span>
              <span>₹400 – 1,400 per person</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.32em] text-muted-foreground animate-float">
          <span>Scroll</span>
          <span className="h-8 w-px bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* STORY STRIP */}
      <section className="py-24 md:py-32">
        <div className="container-luxe grid gap-16 lg:grid-cols-[1fr_1.2fr] items-center">
          <div>
            <SectionLabel>Our Story</SectionLabel>
            <SectionTitle className="mt-6">
              A grain of rice. A canvas of <span className="italic text-gold-grad">flavour.</span>
            </SectionTitle>
            <p className="mt-8 text-base leading-relaxed text-muted-foreground max-w-lg">
              <em className="not-italic font-display text-foreground">Vrihi</em> — the Sanskrit word for rice —
              is the foundation of every Bihari kitchen. Our menu honours that heritage while reaching outward:
              Goan vindaloo, Indo-Chinese classics, contemporary mocktails, all served twelve floors above Atal Path.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground max-w-lg">
              We're proudly <span className="text-foreground">LGBTQ+ friendly</span> and have welcomed
              over <span className="text-gold">1,500 guests</span> who keep returning for the view, the staff, and the gulab jamun.
            </p>
            <Link to="/about" className="mt-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-gold">
              Read our story <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <img src={gallery1} loading="lazy" alt="Candlelit rooftop table" className="aspect-[3/4] w-full object-cover rounded-sm" />
            <img src={ambience} loading="lazy" alt="Live music on the rooftop" className="aspect-[3/4] w-full object-cover rounded-sm mt-10" />
          </div>
        </div>
      </section>

      {/* SIGNATURE DISHES */}
      <section className="py-24 md:py-32 bg-charcoal/40 border-y border-border">
        <div className="container-luxe">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <SectionLabel>Signature Flavours</SectionLabel>
              <SectionTitle className="mt-6">The dishes guests return for.</SectionTitle>
            </div>
            <Link to="/menu" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-gold whitespace-nowrap">
              Full menu <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((d, i) => (
              <article key={d.name} className="group" style={{ animationDelay: `${i * 80}ms` }}>
                <div className="relative overflow-hidden rounded-sm aspect-[4/5] bg-ink">
                  {d.image && (
                    <img
                      src={d.image}
                      loading="lazy"
                      alt={d.name}
                      className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                    />
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
                  {d.tag && (
                    <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.24em] text-gold border border-gold/40 bg-ink/60 backdrop-blur px-2 py-1">
                      {d.tag}
                    </span>
                  )}
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-xl truncate">{d.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{d.desc}</p>
                  </div>
                  <span className="font-display text-gold-grad shrink-0">₹{d.price}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="py-24 md:py-32">
        <div className="container-luxe grid gap-16 lg:grid-cols-2 items-center">
          <div className="order-2 lg:order-1 space-y-10">
            <div>
              <SectionLabel>The Experience</SectionLabel>
              <SectionTitle className="mt-6">More than a view. <br/>An <span className="italic text-gold-grad">atmosphere.</span></SectionTitle>
            </div>
            <ul className="space-y-8">
              {[
                { icon: Sparkles, title: "Panoramic Skydeck", body: "Uninterrupted views of Atal Path and the city's shifting skyline." },
                { icon: Music2, title: "Live Acoustic Sets", body: "Friday and Saturday evenings, performed under string-lit canopies." },
                { icon: Heart, title: "Inclusive by Design", body: "A safe, celebrated space for the LGBTQ+ community and every guest who joins us." },
              ].map((x, i) => (
                <li key={x.title} className="flex gap-6 animate-reveal" style={{ animationDelay: `${i * 120}ms` }}>
                  <div className="grid size-12 shrink-0 place-items-center rounded-sm border border-gold/40 bg-gold/10 text-gold">
                    <x.icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-display text-xl">{x.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{x.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 lg:order-2 relative">
            <img src={ambience} loading="lazy" alt="Rooftop ambience with live music" className="w-full aspect-[4/5] object-cover rounded-sm" />
            <div className="absolute -bottom-8 -left-8 hidden md:flex flex-col justify-end bg-gold p-6 w-56 h-40 rounded-sm">
              <p className="font-display text-xl leading-tight text-primary-foreground">The perfect rhythm for your meal.</p>
              <span className="mt-2 text-[10px] uppercase tracking-[0.28em] text-primary-foreground/70">Every Weekend</span>
            </div>
          </div>
        </div>
      </section>

      {/* COUNTERS */}
      <section className="border-y border-border bg-ink/60 py-16">
        <div className="container-luxe grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { n: "1,568", l: "Google Reviews" },
            { n: "4.5★", l: "Average Rating" },
            { n: "12", l: "Floors Above the City" },
            { n: "9+", l: "Years of Hospitality" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <div className="font-display text-4xl md:text-5xl text-gold-grad">{s.n}</div>
              <div className="mt-2 text-[10px] uppercase tracking-[0.32em] text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 md:py-32">
        <div className="container-luxe">
          <div className="text-center max-w-2xl mx-auto">
            <SectionLabel><span className="mx-auto">Guest Voices</span></SectionLabel>
            <SectionTitle className="mt-6">Loved by the city.</SectionTitle>
          </div>
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {[
              { q: "The gulab jamun was the best dessert. The staff was very nice and polite. The non-veg dishes were as tasty as the veg options.", a: "Drishti Labh", r: "Local Guide" },
              { q: "Delicious food at affordable price. Good service and great behaviour from staff. Perfect for quality family time.", a: "Anil R.", r: "Verified Diner" },
              { q: "The food quality was absolutely awesome and hospitality was extremely good. Rakesh was polite and friendly — thank you.", a: "Nishant Kashyap", r: "Local Guide" },
            ].map((t) => (
              <figure key={t.a} className="glass rounded-sm p-8 flex flex-col gap-6">
                <div className="flex text-gold">{"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}</div>
                <blockquote className="font-display italic text-lg leading-relaxed text-foreground">“{t.q}”</blockquote>
                <figcaption className="mt-auto">
                  <div className="text-sm font-medium">{t.a}</div>
                  <div className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground mt-1">{t.r}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY STRIP */}
      <section className="pb-24 md:pb-32">
        <div className="container-luxe">
          <div className="flex items-end justify-between mb-10">
            <SectionLabel>Moments</SectionLabel>
            <Link to="/gallery" className="text-xs uppercase tracking-[0.28em] text-gold">View gallery →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {[hero, gallery1, ambience, gallery2].map((src, i) => (
              <img key={i} src={src} loading="lazy" alt="Vrihi Skydeck ambience" className="aspect-square w-full object-cover rounded-sm hover:opacity-80 transition" />
            ))}
          </div>
        </div>
      </section>

      {/* RESERVE CTA */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <img src={hero} loading="lazy" alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
        <div className="container-luxe relative text-center max-w-3xl mx-auto">
          <SectionLabel><span className="mx-auto">Tonight</span></SectionLabel>
          <SectionTitle className="mt-6">Reserve your <span className="italic text-gold-grad">place</span> in the sky.</SectionTitle>
          <p className="mt-6 text-muted-foreground">A candlelit table, the breeze of Atal Path, and a menu crafted to be remembered.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/reservations" className="inline-flex items-center gap-3 rounded-sm bg-gold px-7 py-4 text-xs uppercase tracking-[0.28em] text-primary-foreground shadow-[var(--shadow-gold)] hover:brightness-110">
              Reserve a Table <ArrowRight size={14} />
            </Link>
            <a href="tel:07295054268" className="inline-flex items-center gap-3 rounded-sm border border-border px-7 py-4 text-xs uppercase tracking-[0.28em] hover:bg-accent">
              <Phone size={14} /> 072950 54268
            </a>
          </div>
          <div className="mt-10 flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <MapPin size={14} className="text-gold" /> Atal Path, Mahesh Nagar, Patna
          </div>
        </div>
      </section>
    </div>
  );
}
