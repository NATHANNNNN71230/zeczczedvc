"use client";
import { motion } from "framer-motion";
import { User, Mail, Phone, MessageCircle } from "lucide-react";

/**
 * A refined contact form that incorporates icons, interactive styling
 * and subtle animations.  Each input field has a leading icon to
 * visualise its purpose.  The entire form animates into view when
 * scrolled into the viewport and the submit button scales on hover.
 */
export default function ContactForm() {
  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="grid gap-6"
      action="https://formsubmit.co/waveagency.booking@gmail.com"
      method="POST"
      onSubmit={() => (window as any).plausible?.("Form_Contact_Submit")}
    >
      {/* Hidden fields for FormSubmit configuration */}
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_subject" value="Nouveau message depuis Wave Agency" />
      {/* Name field */}
      <label className="relative">
        <User className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-400" />
        <input
          name="name"
          required
          className="w-full rounded-2xl bg-white/5 pl-10 pr-3 py-3 text-white placeholder-zinc-500 outline-none ring-1 ring-white/10 focus:ring-brand-400/40"
          placeholder="Votre nom"
        />
      </label>
      {/* Email field */}
      <label className="relative">
        <Mail className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-400" />
        <input
          type="email"
          name="email"
          required
          className="w-full rounded-2xl bg-white/5 pl-10 pr-3 py-3 text-white placeholder-zinc-500 outline-none ring-1 ring-white/10 focus:ring-brand-400/40"
          placeholder="vous@exemple.com"
        />
      </label>
      {/* Phone field */}
      <label className="relative">
        <Phone className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-400" />
        <input
          name="phone"
          className="w-full rounded-2xl bg-white/5 pl-10 pr-3 py-3 text-white placeholder-zinc-500 outline-none ring-1 ring-white/10 focus:ring-brand-400/40"
          placeholder="+33 …"
        />
      </label>
      {/* Message field */}
      <label className="relative">
        <MessageCircle className="pointer-events-none absolute left-3 top-5 h-5 w-5 text-brand-400" />
        <textarea
          name="message"
          required
          rows={5}
          className="w-full rounded-2xl bg-white/5 pl-10 pr-3 py-3 text-white placeholder-zinc-500 outline-none ring-1 ring-white/10 focus:ring-brand-400/40 resize-none"
          placeholder="Parlez-nous de votre projet…"
        />
      </label>
      {/* Submit button with hover animation */}
      <motion.button
        type="submit"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="mt-2 inline-flex items-center justify-center rounded-2xl bg-brand-500/70 px-6 py-3 text-white font-medium backdrop-blur-md transition-colors duration-300 hover:bg-brand-500"
      >
        Envoyer
      </motion.button>
    </motion.form>
  );
}
