"use client";

import { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

/**
 * A horizontally scrolling carousel for client testimonials.  It uses CSS
 * marquee animations defined in tailwind.config.js to continuously slide
 * testimonial cards from right to left.  Duplicate content is rendered
 * twice to create a seamless loop.  Hovering pauses the animation.
 */
export default function TestimonialsCarousel() {
  // A collection of client feedback. These can be updated with real testimonials.
  const testimonials = [
    {
      quote:
        "Wave Agency nous a accompagné de A à Z. Un partenaire créatif et réactif pour la refonte de notre identité et de notre e‑commerce.",
      author: "Julien, CEO de Musc Intime",
    },
    {
      quote:
        "Grâce à leur expertise en automatisation IA et marketing digital, nous avons doublé notre chiffre d'affaires en trois mois.",
      author: "Sarah, Fondatrice de The One Store",
    },
    {
      quote:
        "Une équipe passionnée qui maîtrise autant le branding que l'événementiel. Nos clients ont été bluffés.",
      author: "Omar, Manager de Luxury Car",
    },
    {
      quote:
        "Design, performance et accompagnement humain : Wave Agency coche toutes les cases pour booster votre business.",
      author: "Léa, Responsable Marketing chez Chez Vict'Or",
    },
  ];

  return (
    <section className="container">
      <h2 className="text-center text-3xl md:text-4xl font-playfair font-bold text-white mb-8">
        <span className="italic text-brand-400 text-4xl md:text-5xl">Ce</span>
        &nbsp;<span className="italic">qu'ils disent de nous</span>
      </h2>
      {/* Display testimonials in a responsive grid instead of an auto‑scrolling carousel.
          Each card animates into view on scroll and slightly scales on hover for interactivity. */}
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {testimonials.map((t, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md"
          >
            {/* Rating and stars */}
            <div className="flex items-center gap-1 mb-2">
              <span className="text-xl font-semibold text-white">5,0</span>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-brand-400" />
                ))}
              </div>
            </div>
            <p className="mb-3 italic text-white/90 leading-relaxed text-base md:text-lg">
              “{t.quote}”
            </p>
            <p className="font-semibold text-brand-400 text-sm md:text-base">{t.author}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}