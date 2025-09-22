"use client";

import { ArrowRight } from "lucide-react";

/**
 * CTAButton renders a call-to-action link styled with a smooth gradient
 * and includes a right-arrow icon. It triggers a Plausible event on
 * click. Use this component in server pages to encapsulate the onClick
 * handler, as server components cannot attach event handlers directly.
 */
export default function CTAButton({ href, children, className }: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      onClick={() => (window as any).plausible?.("CTA_DemandeDevis")}
      className={
        // Base CTA styles: gradient background, rounded corners and subtle shadow.
        "inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-brand-700 px-6 py-3 text-white shadow-md transition-transform duration-200" +
        // On hover, slightly enlarge the button and increase its brightness.  On active, reset scale.
        " hover:scale-105 hover:brightness-110 active:scale-100 " +
        (className ?? "")
      }
    >
      {children}
      <ArrowRight className="h-4 w-4" />
    </a>
  );
}