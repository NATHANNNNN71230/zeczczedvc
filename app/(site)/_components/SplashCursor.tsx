"use client";

/**
 * SplashCursor component
 *
 * Adds a subtle splash of light following the user's cursor. The effect is
 * implemented by updating CSS custom properties on the document root
 * whenever the mouse moves. A fixed overlay uses these variables to
 * position a radial gradient relative to the cursor. The component
 * automatically cleans up the event listener when unmounted.
 */
import { useEffect } from "react";

export default function SplashCursor() {
  useEffect(() => {
    function handleMove(e: MouseEvent) {
      const { clientX, clientY } = e;
      // Normalise coordinates to percentages for CSS usage
      const x = (clientX / window.innerWidth) * 100;
      const y = (clientY / window.innerHeight) * 100;
      document.documentElement.style.setProperty("--cursor-x", `${x}%`);
      document.documentElement.style.setProperty("--cursor-y", `${y}%`);
    }
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);
  return (
    // This overlay renders a radial gradient that follows the cursor via CSS variables.
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-50 mix-blend-screen"
      style={{
        background:
          "radial-gradient(200px at var(--cursor-x, 50%) var(--cursor-y, 50%), rgba(124, 62, 255, 0.3), transparent 80%)",
      }}
    />
  );
}