"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarPlus, MapPin } from "lucide-react";
import { CardFrame } from "@/components/CardFrame";
import {
  MundavalyaArc,
  PaithaniDivider,
} from "@/components/MaharashtrianMotif";
import { WEDDING_CONFIG } from "@/config/wedding";
import { assetPath, buildGoogleCalendarUrl } from "@/lib/motion";
import { playUnrollSound } from "@/lib/unrollSound";

interface ScrollInviteCardProps {
  onUnroll: () => void;
}

const UNROLL_EASE = [0.16, 1, 0.3, 1] as const;

function BrassRoller({ position }: { position: "top" | "bottom" }) {
  return (
    <div
      className={`relative z-20 flex w-[108%] -ml-[4%] items-center justify-center ${
        position === "top" ? "-mb-1.5" : "-mt-1.5"
      }`}
    >
      <div className="brass-finial h-5 w-4 rounded-l-full border border-[#F3D57B]/40" />
      <div className="brass-finial h-6 w-2 rounded-sm border-x border-[#593E0A]" />
      <div className="brass-roller h-4 flex-1 rounded-sm border-y border-[#FFF1C4]/40" />
      <div className="brass-finial h-6 w-2 rounded-sm border-x border-[#593E0A]" />
      <div className="brass-finial h-5 w-4 rounded-r-full border border-[#F3D57B]/40" />
    </div>
  );
}

/**
 * Card 2: Interactive Scroll Unroll & Petal Shower Trigger
 * Smooth, unhurried 2.4s parchment unroll with dedicated chime flourish,
 * Maharashtrian Mundavalya & Paithani accents, and clean button disappearance.
 */
export function ScrollInviteCard({ onUnroll }: ScrollInviteCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  const calendarUrl = buildGoogleCalendarUrl({
    text: WEDDING_CONFIG.mainCalendarEvent.title,
    dates: `${WEDDING_CONFIG.mainCalendarEvent.startDate}/${WEDDING_CONFIG.mainCalendarEvent.endDate}`,
    location: WEDDING_CONFIG.mainCalendarEvent.location,
    details: WEDDING_CONFIG.mainCalendarEvent.details,
  });

  const handleTapScroll = () => {
    if (!isOpen) {
      setIsOpen(true);
      playUnrollSound();
      onUnroll();
    }
  };

  return (
    <CardFrame id="wedding-scroll" className="items-center justify-center text-center">
      <img
        src={assetPath("/art/floral-top-left.png")}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-24 opacity-55"
      />
      <img
        src={assetPath("/art/floral-top-right.png")}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-24 opacity-55"
      />

      <div className="relative z-10 flex w-full flex-col items-center py-4">
        <div
          onClick={!isOpen ? handleTapScroll : undefined}
          role={!isOpen ? "button" : undefined}
          tabIndex={!isOpen ? 0 : undefined}
          onKeyDown={
            !isOpen
              ? (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleTapScroll();
                  }
                }
              : undefined
          }
          aria-expanded={isOpen}
          aria-label={
            isOpen
              ? "Wedding invitation scroll opened"
              : "Tap the scroll to unroll the wedding invitation"
          }
          className={`relative w-[92%] max-w-[330px] select-none ${
            !isOpen ? "cursor-pointer" : ""
          }`}
        >
          <BrassRoller position="top" />

          {/* Smooth height-interpolated parchment unfurl (2.45s slow silk ease) */}
          <motion.div
            initial={false}
            animate={{
              height: isOpen ? 500 : 156,
            }}
            transition={{
              duration: 2.45,
              ease: UNROLL_EASE,
            }}
            className="parchment-surface relative overflow-hidden border-x border-[#B58931]/55 px-5 pt-7 pb-6 text-[#3B0910]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 border border-[#B58931]/30"
            />

            {/* Centered GV Monogram + Mundavalya Pearl Arc */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="flex h-16 w-20 items-center justify-center rounded-full bg-[#3B0910] px-2 py-1.5 shadow-[0_4px_14px_rgba(59,9,16,0.35)] ring-1 ring-[#D4AF37]/60">
                <img
                  src={assetPath("/art/gv-monogram.png")}
                  alt="GV Monogram"
                  className="h-full w-full object-contain"
                />
              </div>
              <MundavalyaArc className="mt-1 opacity-75" />
            </div>

            <AnimatePresence mode="wait">
              {!isOpen ? (
                <motion.div
                  key="closed-prompt"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.35 } }}
                  className="relative z-10 mt-1"
                >
                  <p
                    className="text-xs tracking-[0.12em] text-[#7D4F16]"
                    style={{ fontFamily: "var(--font-devanagari), serif" }}
                  >
                    {WEDDING_CONFIG.couple.marathiInviteTag}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="open-content"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 1.15,
                    delay: 0.72,
                    ease: UNROLL_EASE,
                  }}
                  className="relative z-10 mt-2 flex flex-col items-center text-center"
                >
                  <p
                    className="text-[13px] font-semibold tracking-[0.08em] text-[#7E4D12]"
                    style={{ fontFamily: "var(--font-devanagari), serif" }}
                  >
                    {WEDDING_CONFIG.couple.marathiBlessing}
                  </p>

                  <p className="mt-1.5 font-serif text-[11px] font-semibold tracking-[0.26em] uppercase text-[#8A5A19]">
                    ✦ {WEDDING_CONFIG.couple.scrollHeading} ✦
                  </p>

                  <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.95, delay: 1.0, ease: UNROLL_EASE }}
                    className="mt-2.5 text-[23px] leading-tight font-bold tracking-[0.06em] text-[#3B0910] sm:text-[25px]"
                    style={{ fontFamily: "var(--font-cinzel), Georgia, serif" }}
                  >
                    {WEDDING_CONFIG.couple.groomFull}
                    <span className="my-1 block text-base font-normal italic text-[#9E7B1C]">
                      &amp;
                    </span>
                    {WEDDING_CONFIG.couple.brideFull}
                  </motion.h2>

                  <PaithaniDivider className="my-3 opacity-85" />

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.9, delay: 1.25, ease: UNROLL_EASE }}
                    className="font-serif text-[15px] italic leading-relaxed text-[#4D171E]"
                  >
                    {WEDDING_CONFIG.couple.tagline}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 1.42, ease: UNROLL_EASE }}
                    className="mt-2.5 flex flex-col items-center"
                  >
                    <p className="font-serif text-sm font-semibold tracking-[0.14em] uppercase text-[#5C1A22]">
                      {WEDDING_CONFIG.couple.datesSummary}
                    </p>

                    <p className="mt-1.5 inline-flex items-center gap-1 font-serif text-xs tracking-wide text-[#6D4715]">
                      <MapPin className="h-3 w-3 shrink-0 text-[#9E7B1C]" />
                      <span>
                        {WEDDING_CONFIG.venue.title}, {WEDDING_CONFIG.venue.address}
                      </span>
                    </p>

                    <a
                      href={calendarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-brushed-gold mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-serif text-xs font-semibold tracking-[0.14em] uppercase"
                    >
                      <CalendarPlus className="h-3.5 w-3.5" />
                      <span>{WEDDING_CONFIG.couple.dateBadgeLabel}</span>
                    </a>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <BrassRoller position="bottom" />
        </div>

        {/* Unroll button vanishes cleanly after being pressed */}
        <AnimatePresence>
          {!isOpen && (
            <motion.button
              type="button"
              onClick={handleTapScroll}
              initial={{ opacity: 0, y: 6 }}
              animate={{
                opacity: [0.6, 1, 0.6],
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
                y: -8,
                transition: { duration: 0.45, ease: UNROLL_EASE },
              }}
              transition={{
                opacity: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
                y: { duration: 0.4 },
              }}
              className="mt-6 cursor-pointer rounded-full border border-[#D4AF37]/45 bg-[#2A060B]/85 px-5 py-2 font-serif text-xs tracking-[0.24em] uppercase text-[#F3D57B] shadow-[0_6px_20px_rgba(0,0,0,0.45)] hover:border-[#F3D57B]"
            >
              Tap the scroll to unroll
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </CardFrame>
  );
}
