"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2658.0!2d16.3726!3d48.2256!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476d0790c8b9a9c7%3A0x0!2sWolfsaugasse+6%2C+1200+Wien!5e0!3m2!1sde!2sat!4v1";

// Zwei-Klick-Lösung: Bis zur bewussten Zustimmung wird keine Verbindung zu Google aufgebaut.
// Die Zustimmung gilt nur für diesen Seitenaufruf und wird nicht gespeichert.
// "Karte ausblenden" entfernt das iframe vollständig; erneutes Laden nur per bewusstem Klick.
const ConsentMap = () => {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <div>
        <iframe
          title="Standort FACE AND MORE auf Google Maps"
          src={MAP_SRC}
          className="block h-[220px] w-full grayscale opacity-80"
          style={{ border: 0 }}
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
        <button
          type="button"
          onClick={() => setLoaded(false)}
          className="mt-1 inline-flex min-h-[44px] items-center text-xs text-muted-foreground underline underline-offset-2 transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Karte ausblenden
        </button>
      </div>
    );
  }

  return (
    <div
      className="relative flex h-[220px] w-full flex-col items-center justify-center gap-3 overflow-hidden border border-border bg-primary-soft px-5 text-center"
      role="group"
      aria-label="Standortkarte"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <div className="relative flex flex-col items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-background text-primary shadow-sm">
          <MapPin size={18} aria-hidden="true" />
        </span>
        <div>
          <p className="eyebrow">Standort</p>
          <p className="mt-1 font-serif text-lg leading-tight text-foreground">Wolfsaugasse 6/2, 1200 Wien</p>
        </div>
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="min-h-[44px] bg-primary px-6 text-sm tracking-wide text-primary-foreground transition-colors hover:bg-primary-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Karte laden
        </button>
        <p className="max-w-[17rem] text-xs leading-snug text-muted-foreground">
          Beim Laden werden Daten an Google übertragen.{" "}
          <Link href="/datenschutz" className="underline underline-offset-2 hover:text-foreground">
            Datenschutz
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ConsentMap;
