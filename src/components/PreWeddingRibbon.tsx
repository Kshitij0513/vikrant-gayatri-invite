"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  PreWeddingImage,
  PreWeddingLightbox,
} from "@/components/PreWeddingMedia";
import { WEDDING_CONFIG } from "@/config/wedding";

interface PreWeddingRibbonProps {
  reverse?: boolean;
  label?: string;
}

/**
 * Graceful, slow-gliding horizontal carousel strip of pre-wedding frames
 * woven gently between invitation cards across the vertical journey.
 */
export function PreWeddingRibbon({
  reverse = false,
  label = "Vikrant & Gayatri Memories",
}: PreWeddingRibbonProps) {
  const photos = WEDDING_CONFIG.preWeddingPhotos;
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Duplicate list for seamless continuous horizontal glide
  const strip = [...photos, ...photos];

  return (
    <>
      <div
        aria-label={label}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        className="relative w-full overflow-hidden rounded-[20px] border border-[#D4AF37]/25 bg-[#230409]/70 py-3 shadow-[0_14px_34px_rgba(0,0,0,0.5)]"
      >
        {/* Soft left & right velvet fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#230409] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#230409] to-transparent"
        />

        <motion.div
          animate={{
            x: reverse ? ["-50%", "0%"] : ["0%", "-50%"],
          }}
          transition={{
            duration: 38,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            animationPlayState: isPaused ? "paused" : "running",
          }}
          className="flex w-max items-center gap-3 px-1.5 will-change-transform"
        >
          {strip.map((photo, idx) => {
            const realIdx = idx % photos.length;
            return (
              <button
                key={`${photo.id}-${idx}`}
                type="button"
                onClick={() => setLightboxIdx(realIdx)}
                className={`group relative shrink-0 cursor-pointer overflow-hidden rounded-[12px] border border-[#D4AF37]/45 bg-[#1B0206] p-1 shadow-[0_6px_16px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:scale-[1.03] hover:border-[#F3D57B] ${
                  photo.aspect === "portrait"
                    ? "h-28 w-[84px]"
                    : "h-24 w-32"
                }`}
              >
                <div className="h-full w-full overflow-hidden rounded-[8px]">
                  <PreWeddingImage photo={photo} compact />
                </div>
              </button>
            );
          })}
        </motion.div>
      </div>

      <PreWeddingLightbox
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </>
  );
}
