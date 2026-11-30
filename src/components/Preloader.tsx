"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WEDDING_CONFIG } from "@/config/wedding";
import { assetPath, EDITORIAL_EASE } from "@/lib/motion";

interface PreloaderProps {
  onComplete: () => void;
}

/**
 * Bespoke Preloader:
 * 1. Traces the exact GV monogram calligraphy & olive branch as a metallic gold SVG stroke over 1.8s.
 * 2. Sweeps a diagonal metallic shimmer across the monogram and fades in "29 · 12 · 2026".
 * 3. Splits vertically down the center so dual royal velvet panels slide apart smoothly (1.1s ease-out).
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<"drawing" | "shimmer" | "splitting" | "done">(
    "drawing"
  );

  useEffect(() => {
    const tShimmer = setTimeout(() => setPhase("shimmer"), 1800);
    const tSplit = setTimeout(() => setPhase("splitting"), 2850);
    const tDone = setTimeout(() => {
      setPhase("done");
      onComplete();
    }, 3950);

    return () => {
      clearTimeout(tShimmer);
      clearTimeout(tSplit);
      clearTimeout(tDone);
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (phase === "splitting" || phase === "done") return;
    setPhase("splitting");
    setTimeout(() => {
      setPhase("done");
      onComplete();
    }, 950);
  };

  if (phase === "done") return null;

  const isSplitting = phase === "splitting";

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 h-dvh w-screen overflow-hidden select-none"
        role="dialog"
        aria-label="Vikrant and Gayatri wedding invitation entrance"
      >
        {/* Left Velvet Panel */}
        <motion.div
          initial={{ x: "0%" }}
          animate={{ x: isSplitting ? "-100%" : "0%" }}
          transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
          className="absolute inset-y-0 left-0 w-1/2 border-r border-[#D4AF37]/25 bg-[radial-gradient(circle_at_100%_45%,#3B0910_0%,#260509_65%,#1F0307_100%)] shadow-[12px_0_40px_rgba(0,0,0,0.75)]"
        />

        {/* Right Velvet Panel */}
        <motion.div
          initial={{ x: "0%" }}
          animate={{ x: isSplitting ? "100%" : "0%" }}
          transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
          className="absolute inset-y-0 right-0 w-1/2 border-l border-[#D4AF37]/25 bg-[radial-gradient(circle_at_0%_45%,#3B0910_0%,#260509_65%,#1F0307_100%)] shadow-[-12px_0_40px_rgba(0,0,0,0.75)]"
        />

        {/* Centerpiece Monogram + Date (fades cleanly as panels part) */}
        <motion.div
          animate={{
            opacity: isSplitting ? 0 : 1,
            scale: isSplitting ? 0.96 : 1,
          }}
          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
        >
          {/* Ambient golden halo behind monogram */}
          <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#D4AF37]/10 blur-3xl" />

          {/* Exact GV Monogram SVG Stroke Animation + Foil Shimmer Overlay */}
          <div className="relative h-44 w-56 sm:h-48 sm:w-60">
            <svg
              viewBox="0 0 175 141"
              className="h-full w-full overflow-visible"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="gv-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F3D57B" />
                  <stop offset="50%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="#9E7B1C" />
                </linearGradient>
                <filter id="gv-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="1.4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* G calligraphy stroke */}
              <motion.path
                d="M 40 22 C 14 20, 4 38, 6 52 C 8 64, 24 65, 42 61 C 68 56, 87 38, 88 23 C 88 15, 72 15, 55 28 C 36 43, 25 66, 26 81 C 27 92, 42 93, 55 82 C 65 73, 70 63, 73 57 C 64 78, 52 108, 36 121 C 23 130, 12 123, 15 109 C 19 95, 44 92, 62 84 C 74 79, 84 68, 92 64"
                stroke="url(#gv-gold-grad)"
                strokeWidth="2.35"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#gv-glow)"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.35, ease: EDITORIAL_EASE }}
              />

              {/* V calligraphy stroke + rising botanical stem */}
              <motion.path
                d="M 92 64 C 98 63, 98 73, 91 89 C 83 108, 75 129, 75 138 C 85 131, 108 107, 125 86 C 142 66, 153 46, 153 24 C 153 15, 150 9, 147 6"
                stroke="url(#gv-gold-grad)"
                strokeWidth="2.35"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#gv-glow)"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.25, delay: 0.38, ease: EDITORIAL_EASE }}
              />

              {/* Botanical leaves along stem */}
              {[
                "M 123 90 Q 138 86 150 93 Q 137 96 123 90",
                "M 121 89 Q 129 73 119 60 Q 119 75 121 89",
                "M 136 77 Q 154 66 170 76 Q 154 83 136 77",
                "M 139 62 Q 140 48 128 43 Q 132 56 139 62",
                "M 150 51 Q 163 45 173 51 Q 163 61 150 51",
                "M 149 43 Q 146 29 135 24 Q 140 37 149 43",
                "M 154 37 Q 165 25 170 20 Q 167 33 154 37",
                "M 152 25 Q 156 14 147 6 Q 144 17 152 25",
              ].map((leafD, idx) => (
                <motion.path
                  key={leafD}
                  d={leafD}
                  stroke="url(#gv-gold-grad)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.95 }}
                  transition={{
                    duration: 0.55,
                    delay: 1.05 + idx * 0.08,
                    ease: EDITORIAL_EASE,
                  }}
                />
              ))}
            </svg>

            {/* Cross-fade to the exact extracted GV gold foil monogram from the card */}
            <motion.img
              src={assetPath("/art/gv-monogram.png")}
              alt="GV Monogram"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === "shimmer" ? 1 : 0 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_2px_10px_rgba(212,175,55,0.35)]"
            />

            {/* Diagonal metallic light shimmer sweep */}
            {phase === "shimmer" && (
              <motion.div
                aria-hidden="true"
                initial={{ x: "-130%", opacity: 0 }}
                animate={{ x: "140%", opacity: [0, 0.85, 0] }}
                transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
                className="pointer-events-none absolute inset-y-0 w-24 -skew-x-24 bg-gradient-to-r from-transparent via-[#FFF6D6]/55 to-transparent blur-sm"
              />
            )}
          </div>

          {/* Date fade in below monogram */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: phase === "shimmer" ? 1 : 0,
              y: phase === "shimmer" ? 0 : 10,
            }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            className="text-gold-metallic mt-5 text-lg tracking-[0.38em] sm:text-xl"
          >
            {WEDDING_CONFIG.couple.preloaderDate}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === "shimmer" ? 0.7 : 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-2 font-serif text-xs tracking-[0.28em] uppercase text-[#FBF5E6]/70"
          >
            Vikrant &amp; Gayatri
          </motion.p>
        </motion.div>

        {/* Subtle Skip Button for returning guests */}
        <button
          type="button"
          onClick={handleSkip}
          className="absolute right-5 bottom-6 z-20 rounded-full border border-[#D4AF37]/35 bg-[#1F0307]/70 px-4 py-1.5 font-serif text-xs tracking-[0.22em] uppercase text-[#F3D57B]/85 backdrop-blur-sm transition-colors hover:border-[#F3D57B] hover:text-[#FBF5E6]"
        >
          Skip
        </button>
      </div>
    </AnimatePresence>
  );
}
