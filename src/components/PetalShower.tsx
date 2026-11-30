"use client";

import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";

interface PetalShowerProps {
  active: boolean;
  triggerKey: number;
  onFinish?: () => void;
}

interface PetalSpec {
  id: number;
  startX: number;
  startY: number;
  driftX: number;
  duration: number;
  delay: number;
  size: number;
  rotateStart: number;
  rotateEnd: number;
  kind: "rose" | "blush" | "marigold";
}

function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

/**
 * 7-second physics-inspired shower of rose & marigold petals triggered instantly
 * when the guest taps the scroll to unroll.
 */
export function PetalShower({ active, triggerKey, onFinish }: PetalShowerProps) {
  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => {
      onFinish?.();
    }, 7100);
    return () => clearTimeout(timer);
  }, [active, triggerKey, onFinish]);

  const petals = useMemo<PetalSpec[]>(() => {
    return Array.from({ length: 42 }, (_, i) => {
      const r1 = seededRandom(i + triggerKey * 100 + 1);
      const r2 = seededRandom(i + triggerKey * 100 + 2);
      const r3 = seededRandom(i + triggerKey * 100 + 3);
      const r4 = seededRandom(i + triggerKey * 100 + 4);
      const r5 = seededRandom(i + triggerKey * 100 + 5);
      const kinds: PetalSpec["kind"][] = ["rose", "blush", "marigold"];
      return {
        id: i,
        startX: 4 + r1 * 92,
        // Seed first 12 petals already in upper/mid screen so motion feels instantaneous
        startY: i < 12 ? -4 + r2 * 28 : -18 - r2 * 25,
        driftX: (r3 - 0.5) * 140,
        duration: 4.6 + r4 * 2.3,
        delay: i < 12 ? 0 : r5 * 2.1,
        size: 13 + r1 * 12,
        rotateStart: r2 * 180,
        rotateEnd: 240 + r3 * 360,
        kind: kinds[i % 3],
      };
    });
  }, [triggerKey]);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      {/* Shared gradient definitions */}
      <svg className="sr-only" width="0" height="0" aria-hidden="true">
        <defs>
          <radialGradient id="petal-rose" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#E6647B" />
            <stop offset="65%" stopColor="#A62039" />
            <stop offset="100%" stopColor="#6D0E20" />
          </radialGradient>
          <radialGradient id="petal-blush" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FAD2D9" />
            <stop offset="70%" stopColor="#DF8C9B" />
            <stop offset="100%" stopColor="#B8566A" />
          </radialGradient>
          <radialGradient id="petal-marigold" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFD257" />
            <stop offset="65%" stopColor="#E59819" />
            <stop offset="100%" stopColor="#B86209" />
          </radialGradient>
        </defs>
      </svg>

      {petals.map((p) => {
        const fill =
          p.kind === "rose"
            ? "url(#petal-rose)"
            : p.kind === "blush"
              ? "url(#petal-blush)"
              : "url(#petal-marigold)";

        return (
          <motion.div
            key={`${triggerKey}-${p.id}`}
            initial={{
              x: `${p.startX}vw`,
              y: `${p.startY}vh`,
              rotate: p.rotateStart,
              opacity: 0,
            }}
            animate={{
              x: [
                `${p.startX}vw`,
                `calc(${p.startX}vw + ${p.driftX * 0.6}px)`,
                `calc(${p.startX}vw - ${p.driftX * 0.45}px)`,
                `calc(${p.startX}vw + ${p.driftX}px)`,
              ],
              y: "108vh",
              rotate: p.rotateEnd,
              rotateX: [0, 55, -35, 70],
              opacity: [0, 0.92, 0.92, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: "linear",
              times: [0, 0.35, 0.72, 1],
            }}
            style={{ width: p.size, height: p.size * 1.25 }}
            className="absolute top-0 left-0 will-change-transform"
          >
            <svg viewBox="0 0 24 30" className="h-full w-full drop-shadow-sm">
              <path
                d="M12 1 C19 4, 23 12, 21 20 C19 26, 14 29, 12 29 C10 29, 5 26, 3 20 C1 12, 5 4, 12 1 Z"
                fill={fill}
              />
            </svg>
          </motion.div>
        );
      })}
    </div>
  );
}
