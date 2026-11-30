"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CardFrame } from "@/components/CardFrame";
import { PaithaniDivider } from "@/components/MaharashtrianMotif";
import {
  PreWeddingImage,
  PreWeddingLightbox,
} from "@/components/PreWeddingMedia";
import { WEDDING_CONFIG } from "@/config/wedding";
import { EDITORIAL_EASE } from "@/lib/motion";

/**
 * Couple Photo Gallery
 * Clean asymmetric 2-column editorial grid of 6 gold-trimmed frames mixing
 * portrait (3/4) and landscape (4/3) orientations with tap-to-expand lightbox.
 */
export function GalleryCard() {
  const photos = WEDDING_CONFIG.preWeddingPhotos;
  const [activeLightbox, setActiveLightbox] = useState<number | null>(null);

  const leftColumn = [
    { photo: photos[0], idx: 0 },
    { photo: photos[2], idx: 2 },
    { photo: photos[4], idx: 4 },
  ];
  const rightColumn = [
    { photo: photos[1], idx: 1 },
    { photo: photos[3], idx: 3 },
    { photo: photos[5], idx: 5 },
  ];

  return (
    <>
      <CardFrame id="photo-gallery" tall={false} className="py-10">
        <div className="relative z-10 text-center">
          <p className="font-serif text-xs tracking-[0.28em] uppercase text-[#F3D57B]/85">
            ✦ Our Story ✦
          </p>
          <h2 className="text-gold-metallic mt-2 text-2xl tracking-[0.07em] sm:text-[26px]">
            Our Moments
          </h2>
          <PaithaniDivider className="my-3 opacity-80" />
          <p className="font-serif text-sm italic text-[#FBF5E6]/80">
            Tap any photo to view it full screen
          </p>
        </div>

        {/* Asymmetric Editorial Masonry Grid */}
        <div className="relative z-10 mt-6 grid grid-cols-2 items-start gap-3.5">
          <div className="flex flex-col gap-3.5">
            {leftColumn.map(({ photo, idx }) => (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setActiveLightbox(idx)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className={`group relative w-full cursor-pointer overflow-hidden rounded-[14px] border border-[#D4AF37]/50 bg-[#220408] p-1 shadow-[0_12px_28px_rgba(0,0,0,0.65)] transition-shadow hover:border-[#F3D57B] hover:shadow-[0_0_24px_rgba(212,175,55,0.24)] ${
                  photo.aspect === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[10px]">
                  <PreWeddingImage
                    photo={photo}
                    zoomOnView
                    className="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </motion.button>
            ))}
          </div>
          <div className="mt-5 flex flex-col gap-3.5">
            {rightColumn.map(({ photo, idx }) => (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setActiveLightbox(idx)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className={`group relative w-full cursor-pointer overflow-hidden rounded-[14px] border border-[#D4AF37]/50 bg-[#220408] p-1 shadow-[0_12px_28px_rgba(0,0,0,0.65)] transition-shadow hover:border-[#F3D57B] hover:shadow-[0_0_24px_rgba(212,175,55,0.24)] ${
                  photo.aspect === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[10px]">
                  <PreWeddingImage
                    photo={photo}
                    zoomOnView
                    className="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </CardFrame>

      <PreWeddingLightbox
        activeIndex={activeLightbox}
        onClose={() => setActiveLightbox(null)}
        onChangeIndex={setActiveLightbox}
      />
    </>
  );
}
