"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";

/**
 * LogoLoop displays partner logos in a continuous horizontal marquee.
 * Logos scroll from right to left in a loop, similar to the ReactBits
 * logo-loop demo but arranged in a single row.  To achieve an infinite
 * scroll effect without gaps, the logos array is concatenated with
 * itself.  Each logo image is displayed in grayscale with a subtle
 * hover fade.
 */
export default function LogoLoop({
  logos,
  duration = 30,
  gap = 80,
}: {
  logos: { src: string; alt: string }[];
  /** Duration for one full loop, in seconds */
  duration?: number;
  /** Horizontal space (in pixels) between logos */
  gap?: number;
}) {
  /**
   * To create a smooth horizontal marquee we measure the width of the
   * entire row (including all logos and their spacing) after the
   * component mounts. We duplicate the logos array to create two
   * identical sets, then animate the container from 0 to `-translate`.
   * If the measurement fails (e.g. during SSR or before images load),
   * the logos will still render statically without animation.
   */
  const rowRef = useRef<HTMLDivElement>(null);
  const [translate, setTranslate] = useState(0);

  useEffect(() => {
    const node = rowRef.current;
    if (!node) return;
    const measure = () => {
      // scrollWidth yields the full width of the content, including
      // the duplicate set; divide by 2 to get one set.
      const scroll = node.scrollWidth / 2;
      if (scroll > 0) setTranslate(scroll);
    };
    // Use a timeout to allow images to load before measuring.
    const t = setTimeout(measure, 50);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, [logos, gap]);

  const items = [...logos, ...logos];

  return (
    <div className="overflow-hidden w-full relative">
      <motion.div
        ref={rowRef}
        className="flex items-center"
        // If translate is 0, skip animation to avoid hiding the logos.
        animate={translate ? { x: [0, -translate] } : { x: 0 }}
        transition={{ repeat: Infinity, duration, ease: "linear" }}
      >
        {items.map((logo, idx) => (
          <div
            key={idx}
            className="flex-none flex items-center"
            style={{ marginRight: gap }}
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={80}
              height={80}
              /* Invert the logo colours so text logos (often black) appear light
                 on our dark background. Keep grayscale and adjust opacity for
                 subtlety. */
              className="h-12 w-auto object-contain invert grayscale opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}