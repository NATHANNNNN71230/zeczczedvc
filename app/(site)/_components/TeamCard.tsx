"use client";

import TiltedCard from "@/components/ui/TiltedCard";
import { Sparkles } from "lucide-react";

/**
 * Profile card for team members.  This component draws inspiration
 * from ReactBits’ Profile Card by layering a glass‑like panel over
 * a subtle glow and animating it on hover.  The card contains the
 * member’s name and role; images are intentionally omitted per the
 * latest brief.  On hover, the card scales slightly and the
 * background glow intensifies.
 */
export default function TeamCard({
  name,
  role,
}: {
  name: string;
  role: string;
}) {
  // Compute the initial to display in the decorative corner.  Use the
  // uppercase first letter of the name for a personalised touch.
  const initial = name.charAt(0).toUpperCase();
  return (
    <TiltedCard className="relative overflow-hidden p-8 rounded-3xl group">
      {/* Glowing gradient overlay that intensifies on hover */}
      <div className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-brand-500/30 via-brand-400/15 to-brand-700/30 opacity-50 blur-lg transition-opacity duration-500 group-hover:opacity-90" />
      {/* Top corner decorative initial inside a shimmering badge */}
      <span className="absolute top-4 left-4 flex h-9 w-9 items-center justify-center rounded-full bg-brand-500/20 text-brand-200 font-playfair font-bold text-lg backdrop-blur-sm">
        {initial}
      </span>
      {/* Optional sparkles in the opposite corner to echo the ReactBits aesthetic */}
      <Sparkles className="absolute top-4 right-4 h-6 w-6 text-brand-500/40 group-hover:text-brand-400 transition-colors duration-300" />
      {/* Content wrapper */}
      <div className="flex flex-col items-center justify-center gap-4 text-center">
        <h3 className="text-xl md:text-2xl font-playfair font-semibold text-white">
          {name}
        </h3>
        <p className="text-sm md:text-base text-zinc-300 italic">{role}</p>
      </div>
      {/* Bottom action row replicating the ReactBits profile card vibe */}
      <div className="mt-6 flex justify-center gap-3">
        <div className="rounded-full bg-brand-500/20 px-3 py-1 text-xs text-brand-200 italic backdrop-blur-sm">
          Créatif &amp; réactif
        </div>
        <a
          href="/contact"
          className="rounded-full bg-brand-500/30 px-3 py-1 text-xs text-brand-100 font-semibold backdrop-blur-sm transition-colors duration-300 hover:bg-brand-500/50"
        >
          Contactez‑nous
        </a>
      </div>
    </TiltedCard>
  );
}