import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Phone, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-ink/60 pt-20 pb-10">
      <div className="container-luxe">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="font-display text-2xl">
              VRIHI <span className="text-gold-grad">SKYDECK</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground max-w-xs">
              A rooftop sanctuary above Atal Path — where Bihari soul meets contemporary fine dining.
            </p>
          </div>

          <div>
            <h5 className="text-[10px] uppercase tracking-[0.28em] text-gold mb-5">Visit</h5>
            <p className="flex gap-3 text-sm text-muted-foreground">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
              <span>Atal Path, near Rajdhani Apartment,<br />Mahesh Nagar, Patna, Bihar 800024</span>
            </p>
          </div>

          <div>
            <h5 className="text-[10px] uppercase tracking-[0.28em] text-gold mb-5">Hours</h5>
            <p className="flex gap-3 text-sm text-muted-foreground">
              <Clock size={16} className="mt-0.5 shrink-0 text-gold" />
              <span>Daily 12:00 — 23:00<br />Live music · Fri & Sat</span>
            </p>
            <p className="mt-4 flex gap-3 text-sm text-muted-foreground">
              <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
              <a href="tel:07295054268" className="hover:text-foreground">072950 54268</a>
            </p>
          </div>

          <div>
            <h5 className="text-[10px] uppercase tracking-[0.28em] text-gold mb-5">Follow</h5>
            <div className="flex gap-3">
              <a href="#" aria-label="Instagram" className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground hover:border-gold hover:text-gold transition">
                <Instagram size={16} />
              </a>
              <a href="#" aria-label="Facebook" className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground hover:border-gold hover:text-gold transition">
                <Facebook size={16} />
              </a>
            </div>
            <div className="mt-6 flex flex-col gap-2 text-sm">
              <Link to="/menu" className="text-muted-foreground hover:text-foreground">Menu</Link>
              <Link to="/reservations" className="text-muted-foreground hover:text-foreground">Reservations</Link>
              <Link to="/gallery" className="text-muted-foreground hover:text-foreground">Gallery</Link>
            </div>
          </div>
        </div>

        <div className="hairline mt-16" />
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-3 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          <span>© {new Date().getFullYear()} Vrihi Skydeck. All rights reserved.</span>
          <span>व्रीही स्काईडेक · LGBTQ+ Friendly</span>
        </div>
      </div>
    </footer>
  );
}
