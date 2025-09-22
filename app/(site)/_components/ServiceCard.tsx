"use client";
import { motion } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Laptop, PenTool, Megaphone, Camera } from "lucide-react";
export function ServiceCard({
  title,
  description,
  href,
  iconIndex,
}: {
  title: string;
  description: string;
  href: string;
  iconIndex?: number;
}) {
  // Lookup table for icons.  Only use primitive values here so that
  // functions are not passed from server to this client component.
  const icons = [Laptop, PenTool, Megaphone, Camera];
  const Icon = iconIndex !== undefined ? icons[iconIndex] ?? Laptop : Laptop;
  // Set up a ref to apply a subtle 3D tilt on hover.  This mirrors the
  // behavior of the global TiltedCard component without needing to wrap
  // each card in an extra element.
  const cardRef = useRef<HTMLAnchorElement>(null);
  function handleMouseMove(e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateX = -(y / rect.height) * 4;
    const rotateY = (x / rect.width) * 4;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }
  function handleMouseLeave() {
    const card = cardRef.current;
    if (card) {
      card.style.transform = '';
    }
  }
  return (
    <motion.a
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      href={href}
      className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-transform"
    >
      {/* Radial gradients on hover to create depth */}
        <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          // Slightly stronger gradients for more depth on hover
          background:
            "radial-gradient(70% 70% at 20% 0%, rgba(124,62,255,.35), transparent 65%), radial-gradient(90% 70% at 120% 120%, rgba(255,255,255,.08), transparent 75%)",
        }}
      />
      <div className="relative z-10 flex items-start gap-4">
        {Icon && (
          <div className="flex-shrink-0 h-10 w-10 rounded-lg flex items-center justify-center bg-brand-500/15 text-brand-400">
            <Icon className="h-6 w-6" />
          </div>
        )}
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">{description}</p>
        </div>
        <ArrowUpRight className="size-5 text-white/60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
      </div>
    </motion.a>
  );
}
