"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sparkles,
  X,
} from "lucide-react";
import { CardFrame } from "@/components/CardFrame";
import { PaithaniDivider } from "@/components/MaharashtrianMotif";
import { WEDDING_CONFIG, WeddingEvent } from "@/config/wedding";
import {
  assetPath,
  buildGoogleCalendarUrl,
  EDITORIAL_EASE,
  WEIGHTED_SPRING,
} from "@/lib/motion";

/**
 * Card 4: The Celebrations (Interactive Snap Carousel)
 * Horizontal snap carousel of the 3 arched gold-bordered celebration cards
 * with Maharashtrian subtitles (हळद समारंभ, संगीत संध्या, शुभमंगल · अक्षता व सप्तपदी).
 */
export function CelebrationsCard() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState<WeddingEvent | null>(null);

  const events = WEDDING_CONFIG.events;

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(events.length - 1, index));
    const cardNode = el.children[clamped] as HTMLElement | undefined;
    if (cardNode) {
      const targetLeft =
        cardNode.offsetLeft - (el.clientWidth - cardNode.offsetWidth) / 2;
      el.scrollTo({
        left: targetLeft,
        behavior: "smooth",
      });
    }
    setActiveIndex(clamped);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const handleScroll = () => {
      const center = el.scrollLeft + el.clientWidth / 2;
      let bestIdx = 0;
      let bestDist = Infinity;
      Array.from(el.children).forEach((child, idx) => {
        const htmlChild = child as HTMLElement;
        const childCenter = htmlChild.offsetLeft + htmlChild.offsetWidth / 2;
        const dist = Math.abs(center - childCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      setActiveIndex(bestIdx);
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!selectedEvent) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedEvent(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedEvent]);

  return (
    <>
      <CardFrame id="celebrations" className="px-0 sm:px-0">
        <div className="relative z-10 px-6 text-center">
          <p className="font-serif text-xs tracking-[0.28em] uppercase text-[#F3D57B]/85">
            ✦ The Celebrations ✦
          </p>
          <h2 className="text-gold-metallic mt-2 text-2xl tracking-[0.08em] sm:text-[26px]">
            Celebrations &amp; Dress Code
          </h2>
          <p className="mt-2 font-serif text-sm italic text-[#FBF5E6]/80">
            Swipe across to view each occasion, and tap a card for the dress code
          </p>
        </div>

        <div className="relative z-10 mt-6 w-full">
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous celebration"
            className="absolute top-[42%] left-2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#220408]/85 text-[#F3D57B] backdrop-blur-sm transition-all hover:border-[#F3D57B] disabled:opacity-25"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex === events.length - 1}
            aria-label="Next celebration"
            className="absolute top-[42%] right-2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#220408]/85 text-[#F3D57B] backdrop-blur-sm transition-all hover:border-[#F3D57B] disabled:opacity-25"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div
            ref={trackRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-10 py-3"
          >
            {events.map((ev, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={ev.id}
                  className="flex w-[80%] shrink-0 snap-center flex-col items-center sm:w-[78%]"
                >
                  <motion.button
                    type="button"
                    layoutId={`event-card-${ev.id}`}
                    onClick={() => setSelectedEvent(ev)}
                    animate={{
                      scale: isActive ? 1 : 0.94,
                      opacity: isActive ? 1 : 0.72,
                    }}
                    transition={WEIGHTED_SPRING}
                    className={`group relative flex w-full cursor-pointer flex-col items-center rounded-t-[135px] rounded-b-[20px] border bg-[radial-gradient(circle_at_50%_28%,#4C0B15_0%,#2E050B_65%,#1D0307_100%)] px-5 pt-7 pb-6 text-center transition-shadow duration-300 ${
                      isActive
                        ? "border-[#F3D57B]/75 shadow-[0_0_28px_rgba(212,175,55,0.22),0_18px_36px_rgba(0,0,0,0.7)]"
                        : "border-[#D4AF37]/30 shadow-[0_12px_24px_rgba(0,0,0,0.55)]"
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-2 rounded-t-[126px] rounded-b-[14px] border border-[#D4AF37]/25"
                    />

                    <div className="relative flex h-24 w-32 items-center justify-center">
                      <img
                        src={assetPath(ev.iconSrc)}
                        alt={ev.title}
                        className="max-h-full max-w-full object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <p className="mt-3 font-serif text-xs font-semibold tracking-[0.22em] uppercase text-[#F3D57B]">
                      {ev.dateLabel}
                    </p>

                    <img
                      src={assetPath("/art/lotus-divider.png")}
                      alt=""
                      aria-hidden="true"
                      className="my-2 h-5 w-5 object-contain opacity-85"
                    />

                    <h3 className="text-gold-metallic text-xl leading-snug tracking-[0.06em] sm:text-2xl">
                      {ev.title}
                    </h3>

                    <p
                      className="mt-1 text-xs tracking-[0.08em] text-[#F3D57B]/85"
                      style={{ fontFamily: "var(--font-devanagari), serif" }}
                    >
                      {ev.marathiSubtitle}
                    </p>

                    <PaithaniDivider className="my-3 opacity-75" />

                    <img
                      src={assetPath(ev.outfitIconSrc)}
                      alt=""
                      aria-hidden="true"
                      className="h-16 w-auto object-contain opacity-95 drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
                    />

                    <span className="mt-4 inline-flex items-center gap-1 font-serif text-[11px] tracking-[0.2em] uppercase text-[#F3D57B]/80 group-hover:text-[#F3D57B]">
                      <Sparkles className="h-3 w-3" /> View Dress Code
                    </span>
                  </motion.button>

                  {/* Dress Code Pill below the card */}
                  <div className="mt-3.5 flex w-full flex-col items-center rounded-full border border-[#D4AF37]/30 bg-[#240509]/85 px-4 py-2 shadow-[0_6px_16px_rgba(0,0,0,0.45)]">
                    <span className="font-serif text-xs italic tracking-wide text-[#F3D57B]">
                      {ev.dressCodeTitle}
                    </span>
                    <div className="mt-1.5 flex items-center gap-2">
                      {ev.swatches.map((sw) => (
                        <span
                          key={sw.name}
                          title={sw.name}
                          className="h-3.5 w-3.5 rounded-full border border-[#FBF5E6]/45 shadow-sm"
                          style={{ backgroundColor: sw.hex }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 mt-5 flex items-center justify-center gap-2.5">
          {events.map((ev, idx) => (
            <button
              key={ev.id}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`View ${ev.title}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? "w-7 bg-gradient-to-r from-[#F3D57B] to-[#9E7B1C]"
                  : "w-2 bg-[#D4AF37]/30 hover:bg-[#D4AF37]/60"
              }`}
            />
          ))}
        </div>
      </CardFrame>

      {/* Shared Element Modal Expansion */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedEvent(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#120103]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              layoutId={`event-card-${selectedEvent.id}`}
              onClick={(e) => e.stopPropagation()}
              transition={WEIGHTED_SPRING}
              className="velvet-card-surface relative w-full max-w-[390px] overflow-hidden rounded-[28px] border border-[#F3D57B]/55 px-6 pt-8 pb-7 text-center"
            >
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close event details"
                className="absolute top-4 right-4 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#1F0307]/80 text-[#F3D57B] hover:border-[#F3D57B]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex justify-center">
                <img
                  src={assetPath(selectedEvent.iconSrc)}
                  alt={selectedEvent.title}
                  className="h-24 w-auto object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.65)]"
                />
              </div>

              <p className="mt-3 font-serif text-xs font-semibold tracking-[0.25em] uppercase text-[#F3D57B]">
                {selectedEvent.dateLabel}, {selectedEvent.timeOfDayLabel}
              </p>

              <h3 className="text-gold-metallic mt-1.5 text-2xl tracking-[0.07em]">
                {selectedEvent.title}
              </h3>

              <p
                className="mt-1 text-sm tracking-[0.08em] text-[#F3D57B]/90"
                style={{ fontFamily: "var(--font-devanagari), serif" }}
              >
                {selectedEvent.marathiSubtitle}
              </p>

              <div className="mt-3 flex flex-col items-center gap-1.5 font-serif text-sm text-[#F3D57B]/90">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                  {selectedEvent.venue}
                </span>
              </div>

              <div className="mt-5 rounded-2xl border border-[#D4AF37]/30 bg-[#1F0307]/65 p-4">
                <div className="flex items-center justify-center gap-3">
                  <img
                    src={assetPath(selectedEvent.outfitIconSrc)}
                    alt=""
                    aria-hidden="true"
                    className="h-14 w-auto object-contain opacity-95"
                  />
                  <div className="text-left">
                    <p className="font-serif text-xs tracking-[0.18em] uppercase text-[#D4AF37]">
                      Dress Code
                    </p>
                    <p className="font-serif text-sm italic text-[#F3D57B]">
                      {selectedEvent.dressCodeTitle}
                    </p>
                    <p className="mt-0.5 font-serif text-xs text-[#FBF5E6]/80">
                      {selectedEvent.dressCodeSubtitle}
                    </p>
                  </div>
                </div>
                <div className="mt-3.5 flex flex-wrap items-center justify-center gap-3">
                  {selectedEvent.swatches.map((sw) => (
                    <span
                      key={sw.name}
                      className="inline-flex items-center gap-1.5 font-serif text-xs text-[#FBF5E6]/85"
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-[#FBF5E6]/45"
                        style={{ backgroundColor: sw.hex }}
                      />
                      {sw.name}
                    </span>
                  ))}
                </div>
              </div>

              <motion.a
                whileTap={{ scale: 0.98 }}
                transition={{ ease: EDITORIAL_EASE }}
                href={buildGoogleCalendarUrl({
                  text: selectedEvent.calendar.title,
                  dates: selectedEvent.calendar.dates,
                  location: selectedEvent.calendar.location,
                  details: selectedEvent.calendar.description,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brushed-gold mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 font-serif text-xs font-semibold tracking-[0.16em] uppercase"
              >
                <CalendarPlus className="h-4 w-4" />
                <span>Add to Calendar</span>
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
