import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Check, CalendarCheck, Users, Clock } from "lucide-react";
import { SectionLabel, SectionTitle } from "@/components/site/Section";

export const Route = createFileRoute("/reservations")({
  head: () => ({
    meta: [
      { title: "Reservations — Vrihi Skydeck" },
      { name: "description", content: "Reserve your candlelit rooftop table at Vrihi Skydeck, Patna. Open daily until 11 PM." },
      { property: "og:title", content: "Reservations — Vrihi Skydeck" },
      { property: "og:description", content: "Reserve your rooftop table at Vrihi Skydeck, Patna." },
    ],
  }),
  component: Reservations,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20),
  email: z.string().trim().email("Enter a valid email").max(120),
  date: z.string().min(1, "Pick a date"),
  time: z.string().min(1, "Pick a time"),
  guests: z.coerce.number().min(1).max(20),
  occasion: z.string().max(40).optional(),
  notes: z.string().max(500).optional(),
});

const times = ["12:30", "13:00", "13:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"];

function Reservations() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  return (
    <div className="pt-32 pb-24">
      <div className="container-luxe grid gap-16 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionLabel>Reservations</SectionLabel>
          <SectionTitle className="mt-6">Hold a <span className="italic text-gold-grad">table</span> by the sky.</SectionTitle>
          <p className="mt-6 text-muted-foreground max-w-md">
            Tables are released in 30-minute slots. We hold reservations for 15 minutes past your arrival time.
          </p>

          <ul className="mt-10 space-y-5 text-sm">
            <li className="flex gap-4"><Clock className="text-gold mt-0.5" size={16}/><span>Daily 12:00 — 23:00<br/><span className="text-muted-foreground">Live music · Fri & Sat from 8 PM</span></span></li>
            <li className="flex gap-4"><Users className="text-gold mt-0.5" size={16}/><span>Up to 12 guests online<br/><span className="text-muted-foreground">For larger parties, call 072950 54268</span></span></li>
            <li className="flex gap-4"><CalendarCheck className="text-gold mt-0.5" size={16}/><span>Confirmation by SMS<br/><span className="text-muted-foreground">A reminder is sent 2 hours before your booking</span></span></li>
          </ul>
        </div>

        <div className="glass rounded-sm p-8 md:p-10">
          {submitted ? (
            <div className="text-center py-16 animate-reveal">
              <div className="grid size-16 mx-auto place-items-center rounded-full bg-gold text-primary-foreground">
                <Check size={28} />
              </div>
              <h3 className="mt-6 font-display text-3xl">Your table awaits.</h3>
              <p className="mt-3 text-muted-foreground max-w-sm mx-auto">
                We've received your request and will confirm by SMS within 30 minutes. We can't wait to host you under the lights.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-8 text-xs uppercase tracking-[0.28em] text-gold border-b border-gold/40 pb-1"
              >Make another booking</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-5">
              <Field label="Full Name" name="name" error={errors.name} placeholder="As on your ID" />
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Phone" name="phone" error={errors.phone} placeholder="+91" />
                <Field label="Email" name="email" type="email" error={errors.email} placeholder="you@example.com" />
              </div>
              <div className="grid sm:grid-cols-3 gap-5">
                <Field label="Date" name="date" type="date" error={errors.date} />
                <div>
                  <Label>Time</Label>
                  <select name="time" defaultValue="" className={inputCls}>
                    <option value="" disabled>Select</option>
                    {times.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                  {errors.time && <ErrMsg msg={errors.time}/>}
                </div>
                <div>
                  <Label>Guests</Label>
                  <select name="guests" defaultValue="2" className={inputCls}>
                    {Array.from({ length: 12 }).map((_, i) => <option key={i+1} value={i+1}>{i+1}</option>)}
                  </select>
                </div>
              </div>
              <Field label="Occasion (optional)" name="occasion" placeholder="Anniversary, birthday…" />
              <div>
                <Label>Special Requests</Label>
                <textarea name="notes" rows={3} maxLength={500} className={`${inputCls} resize-none`} placeholder="Allergies, seating preference, surprises…" />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center gap-3 rounded-sm bg-gold px-7 py-4 text-xs uppercase tracking-[0.28em] text-primary-foreground shadow-[var(--shadow-gold)] hover:brightness-110 transition"
              >
                Request Reservation
              </button>
              <p className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground text-center">A confirmation will be sent to your phone.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

const inputCls = "mt-2 w-full rounded-sm border border-border bg-background/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40 transition";

function Label({ children }: { children: React.ReactNode }) {
  return <label className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">{children}</label>;
}
function ErrMsg({ msg }: { msg: string }) {
  return <p className="mt-1 text-xs text-destructive">{msg}</p>;
}
function Field({ label, name, type = "text", placeholder, error }: { label: string; name: string; type?: string; placeholder?: string; error?: string }) {
  return (
    <div>
      <Label>{label}</Label>
      <input name={name} type={type} placeholder={placeholder} className={inputCls} />
      {error && <ErrMsg msg={error} />}
    </div>
  );
}
