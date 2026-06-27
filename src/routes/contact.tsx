import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";
import { SectionLabel, SectionTitle } from "@/components/site/Section";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Vrihi Skydeck" },
      { name: "description", content: "Visit Vrihi Skydeck at Atal Path, Mahesh Nagar, Patna. Call 072950 54268 or write to us." },
      { property: "og:title", content: "Contact — Vrihi Skydeck" },
      { property: "og:description", content: "Visit Vrihi Skydeck at Atal Path, Mahesh Nagar, Patna." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="pt-32 pb-24">
      <div className="container-luxe">
        <div className="max-w-2xl">
          <SectionLabel>Find Us</SectionLabel>
          <SectionTitle className="mt-6">We're <span className="italic text-gold-grad">expecting</span> you.</SectionTitle>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-8">
            {[
              { icon: MapPin, t: "Address", d: <>Atal Path, near Rajdhani Apartment,<br/>Mahesh Nagar, Keshri Nagar,<br/>Patna, Bihar 800024</> },
              { icon: Phone, t: "Phone", d: <a href="tel:07295054268" className="hover:text-gold">072950 54268</a> },
              { icon: Mail, t: "Email", d: <a href="mailto:hello@vrihiskydeck.com" className="hover:text-gold">hello@vrihiskydeck.com</a> },
              { icon: Clock, t: "Hours", d: <>Daily 12:00 — 23:00<br/><span className="text-muted-foreground">Live music · Fri & Sat from 8 PM</span></> },
            ].map((x) => (
              <div key={x.t} className="flex gap-5">
                <div className="grid size-11 shrink-0 place-items-center rounded-sm border border-gold/40 bg-gold/10 text-gold">
                  <x.icon size={16} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">{x.t}</h4>
                  <p className="mt-1 text-sm leading-relaxed">{x.d}</p>
                </div>
              </div>
            ))}
            <div className="flex gap-3 pt-4">
              <a href="#" aria-label="Instagram" className="grid size-11 place-items-center rounded-full border border-border hover:border-gold hover:text-gold transition"><Instagram size={16}/></a>
              <a href="#" aria-label="Facebook" className="grid size-11 place-items-center rounded-full border border-border hover:border-gold hover:text-gold transition"><Facebook size={16}/></a>
            </div>
          </div>

          <div className="overflow-hidden rounded-sm border border-border bg-charcoal aspect-[4/3] lg:aspect-auto lg:min-h-[480px]">
            <iframe
              title="Vrihi Skydeck on the map"
              src="https://www.google.com/maps?q=Vrihi+Skydeck+Atal+Path+Patna&output=embed"
              className="h-full w-full grayscale-[0.4] contrast-[1.1]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
