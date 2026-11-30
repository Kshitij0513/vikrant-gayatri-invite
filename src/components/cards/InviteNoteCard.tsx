"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { CardFrame } from "@/components/CardFrame";
import { PaithaniDivider } from "@/components/MaharashtrianMotif";
import { WEDDING_CONFIG } from "@/config/wedding";
import { assetPath, EDITORIAL_EASE } from "@/lib/motion";

/**
 * Card 3: Invitation Verse & Dress Code Preface
 * Framed with the swaying gold temple bells and floral corner arrangements
 * from the uploaded card, displaying the Marathi blessing and exact invitation lines.
 */
export function InviteNoteCard() {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  const rawSway = useTransform(scrollVelocity, [-1800, 0, 1800], [-6.5, 0, 6.5]);
  const bellSwayLeft = useSpring(rawSway, { stiffness: 75, damping: 14 });
  const bellSwayRight = useSpring(
    useTransform(rawSway, (v) => -v * 0.85),
    { stiffness: 75, damping: 14 }
  );

  return (
    <CardFrame id="invitation-note" className="items-center justify-center text-center">
      {/* Floral Corner Arrangements */}
      <img
        src={assetPath("/art/floral-top-left.png")}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-28 opacity-90 sm:w-32"
      />
      <img
        src={assetPath("/art/floral-top-right.png")}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-28 opacity-90 sm:w-32"
      />

      {/* Hanging Gold Temple Bells swaying with scroll velocity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-between px-4 sm:px-6"
      >
        <div className="flex items-start gap-2.5">
          <motion.img
            src={assetPath("/art/bell-long-left.png")}
            alt=""
            style={{ rotate: bellSwayLeft, transformOrigin: "top center" }}
            animate={{ rotate: [-1.4, 1.4, -1.4] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-9 drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)] sm:w-10"
          />
          <motion.img
            src={assetPath("/art/bell-short-left.png")}
            alt=""
            style={{ rotate: bellSwayRight, transformOrigin: "top center" }}
            animate={{ rotate: [1.2, -1.2, 1.2] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            className="w-8 drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)] sm:w-9"
          />
        </div>

        <div className="flex items-start gap-2.5">
          <motion.img
            src={assetPath("/art/bell-short-right.png")}
            alt=""
            style={{ rotate: bellSwayLeft, transformOrigin: "top center" }}
            animate={{ rotate: [-1.2, 1.2, -1.2] }}
            transition={{ duration: 5.0, repeat: Infinity, ease: "easeInOut" }}
            className="w-8 drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)] sm:w-9"
          />
          <motion.img
            src={assetPath("/art/bell-long-right.png")}
            alt=""
            style={{ rotate: bellSwayRight, transformOrigin: "top center" }}
            animate={{ rotate: [1.4, -1.4, 1.4] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
            className="w-9 drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)] sm:w-10"
          />
        </div>
      </div>

      {/* Exact Invitation Prose + Marathi Maharashtrian Touch */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
        className="relative z-10 mt-24 mb-12 flex max-w-[325px] flex-col items-center px-2"
      >
        <p
          className="text-sm tracking-[0.12em] text-[#F3D57B]"
          style={{ fontFamily: "var(--font-devanagari), serif" }}
        >
          {WEDDING_CONFIG.couple.marathiInviteTag}
        </p>

        <p className="mt-1.5 font-serif text-xs tracking-[0.28em] uppercase text-[#F3D57B]/85">
          ✦ {WEDDING_CONFIG.couple.scrollHeading} ✦
        </p>

        <h2 className="text-gold-metallic mt-3 text-2xl leading-snug tracking-[0.07em] sm:text-[28px]">
          {WEDDING_CONFIG.couple.groomFull}
          <span className="my-1 block font-serif text-lg font-normal italic text-[#F3D57B]/90">
            &amp;
          </span>
          {WEDDING_CONFIG.couple.brideFull}
        </h2>

        <PaithaniDivider className="my-5 opacity-90" />

        <p className="font-serif text-[17px] leading-[1.75] tracking-wide text-[#FBF5E6]/95">
          {WEDDING_CONFIG.couple.introParagraph}
        </p>

        <div className="my-5 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D4AF37]/55 to-transparent" />

        <p className="font-serif text-[16px] italic leading-relaxed text-[#F3D57B]/90">
          {WEDDING_CONFIG.couple.dressCodeIntro}
        </p>
      </motion.div>

      {/* Bottom Floral Corner Accents */}
      <img
        src={assetPath("/art/floral-bottom-left.png")}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-24 opacity-85 sm:w-28"
      />
      <img
        src={assetPath("/art/floral-bottom-right.png")}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 w-24 opacity-85 sm:w-28"
      />
    </CardFrame>
  );
}
