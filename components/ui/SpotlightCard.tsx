"use client";

import { useState } from "react";
import type { Icon as LucideIcon } from "lucide-react";

/**
 * SpotlightCard renders a card with a subtle glow that follows the mouse
 * cursor. Use it to highlight features or reasons to choose Wave Agency.
 *
 * Accepts a title, description and an icon (from lucide-react). This
 * component is a client component because it tracks mouse movement to
 * update CSS variables for the radial gradient.
 */
export default function SpotlightCard({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon: LucideIcon;
}) {
  // Store the mouse position relative to the card
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMouse({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }}
      className="group relative overflow-hidden rounded-2xl border border-brand-400/20 bg-white/[0.05] p-6 backdrop-blur"
      style={{
        // Expose custom properties so the gradient can follow the cursor
        // These variables are read in the inline style below
        ['--mouse-x' as any]: `${mouse.x}px`,
        ['--mouse-y' as any]: `${mouse.y}px`,
      }}
    >
      <div className="relative z-10 space-y-3">
        {Icon && <Icon className="h-8 w-8 text-brand-400" />}
        <h3 className="text-lg font-semibold text-white font-playfair italic">{title}</h3>
        <p className="text-sm text-zinc-300 leading-relaxed italic">{description}</p>
      </div>
      {/* Glow overlay: radial gradient that follows the cursor. The
          background is transparent by default and fades in on hover via
          group-hover classes. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(124,62,255,0.3), transparent 60%)`,
        }}
      />
    </div>
  );
}