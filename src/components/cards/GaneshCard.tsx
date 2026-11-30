"use client";

import { motion } from "framer-motion";
import { CardFrame } from "@/components/CardFrame";
import { WEDDING_CONFIG } from "@/config/wedding";
import { assetPath, EDITORIAL_EASE } from "@/lib/motion";

interface GaneshCardProps {
  ready: boolean;
}

/**
 * Card 1: Shri Ganesh Blessing
 * Displays the exact Shri Ganesh artwork from the reference PDF with ambient
 * scale breathing, followed by "ॐ श्री गणेशाय नमः" and word-by-word golden
 * shloka illumination.
 */
export function GaneshCard({ ready }: GaneshCardProps) {
  const wordsLine1 = WEDDING_CONFIG.ganeshBlessing.shlokaLine1.split(" ");
  const wordsLine2 = WEDDING_CONFIG.ganeshBlessing.shlokaLine2.split(" ");

  return (
    <CardFrame id="ganesh-blessing" className="items-center text-center">
      {/* Top subtle floral corner accents */}
      <img
        src={assetPath("/art/floral-top-left.png")}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-28 opacity-75 sm:w-32"
      />
      <img
        src={assetPath("/art/floral-top-right.png")}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-28 opacity-75 sm:w-32"
      />

      {/* Shri Ganesh Artwork with gentle ambient scale breathing */}
      <div className="relative z-10 mt-6 flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          {/* Warm radial diya glow behind Ganesh ji */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(243,213,123,0.22)_0%,rgba(212,175,55,0.06)_50%,transparent_75%)] blur-xl"
          />
          <motion.img
            src={assetPath("/art/shri-ganesh.png")}
            alt="Shri Ganesh seated on pink lotus"
            animate={{
              scale: [1, 1.025, 1],
            }}
            transition={{
              duration: 5.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative h-60 w-auto object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)] sm:h-64"
          />
        </div>

        {/* Invocation */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EDITORIAL_EASE }}
          className="text-gold-metallic mt-5 text-2xl tracking-[0.06em] sm:text-[26px]"
          style={{ fontFamily: "var(--font-devanagari), serif" }}
        >
          {WEDDING_CONFIG.ganeshBlessing.invocation}
        </motion.h1>

        {/* Gold lotus divider */}
        <img
          src={assetPath("/art/lotus-divider.png")}
          alt=""
          aria-hidden="true"
          className="my-4 h-7 w-7 object-contain opacity-90"
        />

        {/* Sanskrit Shloka illuminating word by word */}
        <div
          className="max-w-[330px] space-y-2 text-[17px] leading-[1.85] tracking-wide text-[#FBF5E6] sm:text-lg"
          style={{ fontFamily: "var(--font-devanagari), serif" }}
        >
          <p className="flex flex-wrap justify-center gap-x-1.5 gap-y-0.5">
            {wordsLine1.map((word, idx) => (
              <motion.span
                key={`l1-${idx}`}
                initial={{ opacity: 0.18, color: "#9C846B", textShadow: "0 0 0px rgba(243,213,123,0)" }}
                animate={
                  ready
                    ? {
                        opacity: 1,
                        color: ["#FBF5E6", "#F3D57B", "#FBF5E6"],
                        textShadow: [
                          "0 0 0px rgba(243,213,123,0)",
                          "0 0 14px rgba(243,213,123,0.65)",
                          "0 0 4px rgba(243,213,123,0.18)",
                        ],
                      }
                    : {}
                }
                transition={{
                  duration: 0.85,
                  delay: 0.45 + idx * 0.24,
                  ease: EDITORIAL_EASE,
                }}
              >
                {word}
              </motion.span>
            ))}
          </p>
          <p className="flex flex-wrap justify-center gap-x-1.5 gap-y-0.5">
            {wordsLine2.map((word, idx) => (
              <motion.span
                key={`l2-${idx}`}
                initial={{ opacity: 0.18, color: "#9C846B", textShadow: "0 0 0px rgba(243,213,123,0)" }}
                animate={
                  ready
                    ? {
                        opacity: 1,
                        color: ["#FBF5E6", "#F3D57B", "#FBF5E6"],
                        textShadow: [
                          "0 0 0px rgba(243,213,123,0)",
                          "0 0 14px rgba(243,213,123,0.65)",
                          "0 0 4px rgba(243,213,123,0.18)",
                        ],
                      }
                    : {}
                }
                transition={{
                  duration: 0.85,
                  delay: 0.45 + (wordsLine1.length + idx) * 0.24,
                  ease: EDITORIAL_EASE,
                }}
              >
                {word}
              </motion.span>
            ))}
          </p>
        </div>
      </div>

      {/* Gentle scroll cue at base of Card 1 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 0.78 } : { opacity: 0 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        className="relative z-10 mt-6 flex flex-col items-center gap-1.5"
      >
        <span className="font-serif text-[11px] tracking-[0.28em] uppercase text-[#F3D57B]/80">
          Scroll Down
        </span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
          className="h-4 w-[1px] bg-gradient-to-b from-[#F3D57B] to-transparent"
        />
      </motion.div>
    </CardFrame>
  );
}
