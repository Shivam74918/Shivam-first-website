import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CalendarCheck, ArrowUp } from "lucide-react";

export function FloatingReserve() {
  const [show, setShow] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/reservations") return null;

  return (
    <div className={`fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 transition-all duration-500 ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className="grid size-11 place-items-center rounded-full border border-border bg-background/80 backdrop-blur text-muted-foreground hover:text-gold hover:border-gold transition"
      >
        <ArrowUp size={16} />
      </button>
      <Link
        to="/reservations"
        className="group inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-xs font-medium uppercase tracking-[0.24em] text-primary-foreground shadow-[var(--shadow-gold)] hover:brightness-110 animate-float"
      >
        <CalendarCheck size={16} />
        Reserve
      </Link>
    </div>
  );
}
