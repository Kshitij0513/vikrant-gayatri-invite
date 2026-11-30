"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight, X } from "lucide-react";
import { PreWeddingPhoto, WEDDING_CONFIG } from "@/config/wedding";
import { assetPath, EDITORIAL_EASE, WEIGHTED_SPRING } from "@/lib/motion";

export function MomentFallback({
  photo,
  compact = false,
}: {
  photo: PreWeddingPhoto;
  compact?: boolean;
}) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_38%,#4F0D18_0%,#2E050B_70%,#1B0206_100%)] p-3 text-center">
      <div className="pointer-events-none absolute inset-1.5 border border-[#D4AF37]/25" />
      <div className="pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t border-l border-[#F3D57B]/70" />
      <div className="pointer-events-none absolute top-1.5 right-1.5 h-2.5 w-2.5 border-t border-r border-[#F3D57B]/70" />
      <div className="pointer-events-none absolute bottom-1.5 left-1.5 h-2.5 w-2.5 border-b border-l border-[#F3D57B]/70" />
      <div className="pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-r border-b border-[#F3D57B]/70" />

      <div
        className={`flex items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#240409]/70 text-[#F3D57B]/85 shadow-[0_0_16px_rgba(212,175,55,0.14)] ${
          compact ? "h-7 w-7" : "h-10 w-10"
        }`}
      >
        <Camera className={`${compact ? "h-3.5 w-3.5" : "h-4 w-4"} stroke-[1.35]`} />
      </div>

      <span
        className={`text-gold-metallic uppercase ${
          compact
            ? "mt-1.5 text-[10px] tracking-[0.16em]"
            : "mt-3 text-sm tracking-[0.22em]"
        }`}
      >
        {photo.label}
      </span>

      {!compact && (
        <span className="mt-1 font-serif text-[12px] italic text-[#FBF5E6]/65">
          {photo.caption}
        </span>
      )}
    </div>
  );
}

export function PreWeddingImage({
  photo,
  compact = false,
  zoomOnView = false,
  className = "",
}: {
  photo: PreWeddingPhoto;
  compact?: boolean;
  zoomOnView?: boolean;
  className?: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return <MomentFallback photo={photo} compact={compact} />;
  }

  if (zoomOnView) {
    return (
      <motion.img
        src={assetPath(photo.src)}
        alt={`${photo.label}: ${photo.caption}`}
        onError={() => setHasError(true)}
        initial={{ scale: 1.06 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.3, ease: EDITORIAL_EASE }}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <img
      src={assetPath(photo.src)}
      alt={`${photo.label}: ${photo.caption}`}
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

export function PreWeddingLightbox({
  activeIndex,
  onClose,
  onChangeIndex,
}: {
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}) {
  const photos = WEDDING_CONFIG.preWeddingPhotos;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft")
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      if (e.key === "ArrowRight")
        onChangeIndex((activeIndex + 1) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, onClose, onChangeIndex, photos.length]);

  const currentPhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <AnimatePresence>
      {currentPhoto && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0D0103]/95 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#260509]/85 text-[#F3D57B] hover:border-[#F3D57B]"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-[440px] flex-col items-center"
          >
            <motion.div
              key={currentPhoto.id}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.28}
              onDragEnd={(_, info) => {
                if (info.offset.x < -55)
                  onChangeIndex((activeIndex + 1) % photos.length);
                else if (info.offset.x > 55)
                  onChangeIndex(
                    (activeIndex - 1 + photos.length) % photos.length
                  );
              }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={WEIGHTED_SPRING}
              className={`w-full overflow-hidden rounded-[18px] border border-[#F3D57B]/60 bg-[#220408] p-1.5 shadow-[0_24px_70px_rgba(0,0,0,0.85)] ${
                currentPhoto.aspect === "portrait"
                  ? "aspect-[3/4] max-h-[70dvh]"
                  : "aspect-[4/3]"
              }`}
            >
              <div className="h-full w-full overflow-hidden rounded-[12px]">
                <PreWeddingImage photo={currentPhoto} />
              </div>
            </motion.div>

            <div className="mt-4 flex w-full items-center justify-between px-2">
              <button
                type="button"
                onClick={() =>
                  onChangeIndex(
                    (activeIndex - 1 + photos.length) % photos.length
                  )
                }
                aria-label="Previous photo"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#260509]/80 text-[#F3D57B] hover:border-[#F3D57B]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="text-center">
                <p className="text-gold-metallic text-sm tracking-[0.2em] uppercase">
                  {currentPhoto.label}
                </p>
                <p className="mt-0.5 font-serif text-sm italic text-[#FBF5E6]/80">
                  {currentPhoto.caption}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onChangeIndex((activeIndex + 1) % photos.length)
                }
                aria-label="Next photo"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#260509]/80 text-[#F3D57B] hover:border-[#F3D57B]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
