import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3 backdrop-blur-xl bg-background/70 border-b border-border" : "py-5 bg-transparent"
      }`}
    >
      <div className="container-luxe flex items-center justify-between gap-6">
        <Link to="/" className="flex min-w-0 flex-col leading-tight">
          <span className="font-display text-xl md:text-2xl tracking-tight">
            VRIHI <span className="text-gold-grad">SKYDECK</span>
          </span>
          <span className="text-[10px] uppercase tracking-[0.32em] text-muted-foreground">Rooftop · Patna</span>
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative text-xs uppercase tracking-[0.28em] transition-colors ${
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
                {active && <span className="absolute -bottom-2 left-1/2 h-px w-6 -translate-x-1/2 bg-gold" />}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Link
            to="/reservations"
            className="group relative inline-flex items-center gap-2 rounded-sm border border-gold/50 bg-gold/10 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.24em] text-gold transition hover:bg-gold hover:text-primary-foreground"
          >
            Reserve a Table
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border text-foreground"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden container-luxe mt-4 animate-reveal">
          <div className="glass rounded-sm p-6 flex flex-col gap-5">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="text-sm uppercase tracking-[0.28em] text-muted-foreground hover:text-foreground">
                {l.label}
              </Link>
            ))}
            <Link
              to="/reservations"
              className="mt-2 inline-flex items-center justify-center rounded-sm bg-gold px-5 py-3 text-xs uppercase tracking-[0.24em] text-primary-foreground"
            >Reserve a Table</Link>
          </div>
        </div>
      )}
    </header>
  );
}
