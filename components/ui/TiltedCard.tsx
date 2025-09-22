"use client";

import { useRef } from "react";

/**
 * TiltedCard wraps its children in a container that tilts in 3D
 * perspective based on the user's mouse position. This subtle effect
 * adds depth and interactivity to feature cards without overwhelming
 * the reader. The tilt resets when the mouse leaves the card.
 */
export default function TiltedCard({ children, className }: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    const card = ref.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateX = -(y / rect.height) * 6; // adjust the multiplier for sensitivity
    const rotateY = (x / rect.width) * 6;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }

  function resetTilt() {
    const card = ref.current;
    if (card) {
      card.style.transform = "";
    }
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className={
        "relative rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-transform duration-300 " +
        (className ?? "")
      }
    >
      {children}
    </div>
  );
}