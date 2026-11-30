"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { CardFrame } from "@/components/CardFrame";
import {
  MundavalyaArc,
  PaithaniDivider,
} from "@/components/MaharashtrianMotif";
import { WEDDING_CONFIG } from "@/config/wedding";
import { assetPath, EDITORIAL_EASE } from "@/lib/motion";

/**
 * Card 5: Closing Blessing & Venue
 * Renders the Marathi cordial note & exact closing verses from the wedding card
 * above the gold mandap footer artwork, followed by The Venue card.
 */
export function ClosingCard() {
  return (
    <div className="space-y-6 pb-10">
      {/* Closing Verse & Mandap Card */}
      <CardFrame id="closing-blessing" tall={false} className="pt-10 pb-0 text-center">
        <div className="relative z-10 mx-auto max-w-[330px] px-1">
          <img
            src={assetPath("/art/lotus-divider.png")}
            alt=""
            aria-hidden="true"
            className="mx-auto mb-3 h-7 w-7 object-contain opacity-90"
          />

          <p
            className="mb-3 text-sm tracking-[0.08em] text-[#F3D57B]"
            style={{ fontFamily: "var(--font-devanagari), serif" }}
          >
            {WEDDING_CONFIG.closing.marathiClosing}
          </p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
            className="font-serif text-base leading-relaxed tracking-[0.1em] uppercase text-[#F3D57B]"
          >
            {WEDDING_CONFIG.closing.verse}
          </motion.p>

          <p className="mt-4 font-serif text-[16px] italic leading-relaxed text-[#FBF5E6]/90">
            {WEDDING_CONFIG.closing.warmSignOff}
          </p>

          <p className="mt-4 font-serif text-[11px] tracking-[0.22em] uppercase text-[#D4AF37]/85">
            {WEDDING_CONFIG.closing.footerLine}
          </p>
        </div>

        {/* Exact Mandap Footer & Bottom Floral Corners */}
        <div className="relative mt-6 -mx-5 sm:-mx-6">
          <img
            src={assetPath("/art/floral-bottom-left.png")}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 z-10 w-20 opacity-90 sm:w-24"
          />
          <img
            src={assetPath("/art/floral-bottom-right.png")}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 z-10 w-20 opacity-90 sm:w-24"
          />
          <img
            src={assetPath("/art/mandap-footer.png")}
            alt="Royal Gold Wedding Mandap"
            className="relative z-0 mx-auto w-full object-contain opacity-95 drop-shadow-[0_-6px_18px_rgba(0,0,0,0.5)]"
          />
        </div>
      </CardFrame>

      {/* The Venue Card */}
      <CardFrame id="venue" tall={false} className="space-y-5 py-10 text-center">
        <div className="relative z-10">
          <p className="font-serif text-xs tracking-[0.28em] uppercase text-[#F3D57B]/85">
            ✦ {WEDDING_CONFIG.venue.heading} ✦
          </p>
          <h2 className="text-gold-metallic mt-2 text-2xl leading-snug tracking-[0.06em]">
            {WEDDING_CONFIG.venue.title}
          </h2>
          <p className="mx-auto mt-2 font-serif text-base tracking-wide text-[#FBF5E6]/90">
            {WEDDING_CONFIG.venue.address}
          </p>

          <a
            href={WEDDING_CONFIG.venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brushed-gold mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 font-serif text-xs font-semibold tracking-[0.18em] uppercase"
          >
            <MapPin className="h-4 w-4" />
            <span>Open in Google Maps</span>
          </a>
        </div>

        <PaithaniDivider className="relative z-10 opacity-80" />

        <div className="relative z-10 flex flex-col items-center pt-1">
          <img
            src={assetPath("/art/gv-monogram.png")}
            alt="GV Monogram"
            className="mx-auto h-12 w-auto object-contain opacity-85"
          />
          <MundavalyaArc className="mt-1 opacity-65" />
          <p className="mt-2 font-serif text-xs tracking-[0.22em] uppercase text-[#D4AF37]/80">
            {WEDDING_CONFIG.couple.groomFull} &amp;{" "}
            {WEDDING_CONFIG.couple.brideFull}
          </p>
          <p className="mt-1 font-serif text-[11px] tracking-[0.24em] uppercase text-[#F3D57B]/70">
            {WEDDING_CONFIG.couple.preloaderDate}
          </p>
        </div>
      </CardFrame>
    </div>
  );
}
