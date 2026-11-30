"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { EDITORIAL_EASE } from "@/lib/motion";

interface CardFrameProps {
  children: ReactNode;
  id?: string;
  className?: string;
  tall?: boolean;
}

/**
 * Heavy embossed cotton-velvet card surface with subtle antique brass hairline
 * framing, tuned to breathe as a mobile-first 9:16 editorial sheet.
 */
export function CardFrame({
  children,
  id,
  className = "",
  tall = true,
}: CardFrameProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
      className={`velvet-card-surface relative mx-auto w-full overflow-hidden rounded-[26px] border border-[#D4AF37]/30 px-5 py-9 sm:px-6 ${
        tall ? "min-h-[82dvh] flex flex-col justify-between" : ""
      } ${className}`}
    >
      {/* Subtle inner brass hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-[18px] border border-[#D4AF37]/15"
      />
      {children}
    </motion.section>
  );
}
