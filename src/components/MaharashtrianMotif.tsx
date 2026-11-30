"use client";

import { useId } from "react";

/**
 * Subtle antique-gold Maharashtrian Paithani paisley (Kairi) & Mundavalya
 * pearl-arc ornament rendered in crisp brushed gold SVG.
 */
export function PaithaniDivider({ className = "" }: { className?: string }) {
  const gradId = useId();
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-2.5 ${className}`}
    >
      <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#D4AF37]/75" />
      <svg
        viewBox="0 0 80 22"
        className="h-5 w-16 overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3D57B" />
            <stop offset="55%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9E7B1C" />
          </linearGradient>
        </defs>
        <path
          d="M27 11 C22 5, 13 5, 11 11 C10 15, 15 17, 21 15 C24 14, 26 12, 27 11 Z"
          stroke={`url(#${gradId})`}
          strokeWidth="1.25"
          fill="rgba(212,175,55,0.14)"
        />
        <path
          d="M40 3 L45 11 L40 19 L35 11 Z"
          stroke={`url(#${gradId})`}
          strokeWidth="1.25"
          fill="rgba(243,213,123,0.22)"
        />
        <circle cx="31.5" cy="11" r="1.4" fill="#FBF5E6" opacity="0.85" />
        <circle cx="48.5" cy="11" r="1.4" fill="#FBF5E6" opacity="0.85" />
        <path
          d="M53 11 C58 5, 67 5, 69 11 C70 15, 65 17, 59 15 C56 14, 54 12, 53 11 Z"
          stroke={`url(#${gradId})`}
          strokeWidth="1.25"
          fill="rgba(212,175,55,0.14)"
        />
      </svg>
      <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#D4AF37]/75" />
    </div>
  );
}

/**
 * Delicate Maharashtrian Mundavalya (hanging pearl & gold festoon) arc
 * used subtly below monograms and ceremonial headers.
 */
export function MundavalyaArc({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 28"
      className={`h-6 w-40 overflow-visible ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 4 Q51 20 90 12 Q129 20 168 4"
        stroke="rgba(212,175,55,0.65)"
        strokeWidth="1"
      />
      {[20, 36, 52, 68, 90, 112, 128, 144, 160].map((cx, i) => {
        const cy =
          cx === 90
            ? 14
            : cx < 90
              ? 8 + Math.sin(((cx - 12) / 78) * Math.PI) * 9
              : 8 + Math.sin(((168 - cx) / 78) * Math.PI) * 9;
        return (
          <g key={cx}>
            <line
              x1={cx}
              y1={cy - 1}
              x2={cx}
              y2={cy + (i === 4 ? 7 : 4.5)}
              stroke="rgba(212,175,55,0.55)"
              strokeWidth="0.8"
            />
            <circle
              cx={cx}
              cy={cy + (i === 4 ? 8 : 5.5)}
              r={i === 4 ? 2.2 : 1.5}
              fill={i === 4 ? "#F3D57B" : "#FBF5E6"}
              opacity={0.9}
            />
          </g>
        );
      })}
    </svg>
  );
}
