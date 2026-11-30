"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { assetPath } from "@/lib/motion";

/**
 * Module-level singleton audio element so React StrictMode remounts or
 * component updates never interrupt or stop playback.
 */
let sharedAudio: HTMLAudioElement | null = null;
let userMuted = false;

function getSharedAudio(): HTMLAudioElement {
  if (!sharedAudio) {
    const audio = new Audio(assetPath(WEDDING_CONFIG.audioPath));
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.42;
    // Defensive loop fallback in case a mobile browser ignores audio.loop
    audio.addEventListener("ended", () => {
      if (!userMuted) {
        audio.currentTime = 0;
        void audio.play().catch(() => {});
      }
    });
    sharedAudio = audio;
  }
  return sharedAudio;
}

/**
 * Minimal floating brushed-gold ambient audio toggle.
 * Keeps dreamy sitar & bansuri music playing continuously across the entire
 * experience without stopping on StrictMode remounts, track end, or tab focus changes.
 */
export function AudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false);

  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);

  const startFallbackDrone = useCallback(async () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!ctxRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.setValueAtTime(0.0001, ctx.currentTime);

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(520, ctx.currentTime);

        const freqs = [138.59, 207.65, 277.18];
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          osc.type = idx === 2 ? "sine" : "triangle";
          osc.frequency.setValueAtTime(f, ctx.currentTime);
          oscGain.gain.setValueAtTime(idx === 0 ? 0.25 : 0.12, ctx.currentTime);
          osc.connect(oscGain);
          oscGain.connect(filter);
          osc.start();
        });

        filter.connect(master);
        master.connect(ctx.destination);
        ctxRef.current = ctx;
        masterGainRef.current = master;
      }

      if (ctxRef.current.state === "suspended") {
        await ctxRef.current.resume();
      }
      if (masterGainRef.current && ctxRef.current) {
        masterGainRef.current.gain.cancelScheduledValues(
          ctxRef.current.currentTime
        );
        masterGainRef.current.gain.linearRampToValueAtTime(
          0.08,
          ctxRef.current.currentTime + 0.8
        );
      }
      setIsPlaying(true);
      return true;
    } catch {
      return false;
    }
  }, []);

  const stopFallbackDrone = useCallback(() => {
    if (ctxRef.current && masterGainRef.current) {
      masterGainRef.current.gain.cancelScheduledValues(
        ctxRef.current.currentTime
      );
      masterGainRef.current.gain.linearRampToValueAtTime(
        0.0001,
        ctxRef.current.currentTime + 0.4
      );
    }
  }, []);

  const startPlaybackExplicit = useCallback(async () => {
    const audio = getSharedAudio();
    try {
      await audio.play();
      return;
    } catch {
      // Fallback only if MP3 decode/play fails
    }
    await startFallbackDrone();
  }, [startFallbackDrone]);

  useEffect(() => {
    const audio = getSharedAudio();

    const syncPlay = () => setIsPlaying(true);
    const syncPause = () => setIsPlaying(false);
    audio.addEventListener("play", syncPlay);
    audio.addEventListener("pause", syncPause);

    const ensurePlaying = () => {
      if (userMuted) return;
      if (audio.paused) {
        void audio.play().catch(() => {});
      }
    };

    // 1. Attempt unmuted autoplay immediately on load
    ensurePlaying();

    // 2. Unlock & keep alive on first user gestures if browser blocked initial autoplay
    const onGesture = (ev: Event) => {
      if (userMuted) return;
      if (
        buttonRef.current &&
        ev.target instanceof Node &&
        buttonRef.current.contains(ev.target)
      ) {
        return;
      }
      ensurePlaying();
    };

    // 3. Auto-resume if mobile OS paused audio when switching tabs or locking screen
    const onVisibilityOrFocus = () => {
      if (document.visibilityState === "visible") {
        ensurePlaying();
      }
    };

    window.addEventListener("pointerdown", onGesture, {
      capture: true,
      passive: true,
    });
    window.addEventListener("touchstart", onGesture, {
      capture: true,
      passive: true,
    });
    window.addEventListener("click", onGesture, {
      capture: true,
      passive: true,
    });
    window.addEventListener("keydown", onGesture, {
      capture: true,
      passive: true,
    });
    document.addEventListener("visibilitychange", onVisibilityOrFocus);
    window.addEventListener("pageshow", ensurePlaying);
    window.addEventListener("focus", ensurePlaying);

    const onScrollUnroll = () => {
      if (!userMuted) {
        void startPlaybackExplicit();
      }
    };
    window.addEventListener("wedding:start-ambient", onScrollUnroll);

    return () => {
      audio.removeEventListener("play", syncPlay);
      audio.removeEventListener("pause", syncPause);
      window.removeEventListener("pointerdown", onGesture, true);
      window.removeEventListener("touchstart", onGesture, true);
      window.removeEventListener("click", onGesture, true);
      window.removeEventListener("keydown", onGesture, true);
      document.removeEventListener("visibilitychange", onVisibilityOrFocus);
      window.removeEventListener("pageshow", ensurePlaying);
      window.removeEventListener("focus", ensurePlaying);
      window.removeEventListener("wedding:start-ambient", onScrollUnroll);
    };
  }, [startPlaybackExplicit]);

  const handleToggle = async () => {
    const audio = getSharedAudio();
    if (isPlaying || !audio.paused) {
      userMuted = true;
      audio.pause();
      stopFallbackDrone();
      setIsPlaying(false);
      return;
    }

    userMuted = false;
    await startPlaybackExplicit();
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleToggle}
      aria-label={isPlaying ? "Mute ambient wedding music" : "Play ambient wedding music"}
      title={isPlaying ? "Mute wedding music" : "Play dreamy wedding music"}
      className="fixed top-4 right-4 z-40 flex h-10 items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#260509]/80 px-3.5 text-xs tracking-[0.18em] uppercase text-[#F3D57B] backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.55)] transition-all duration-300 hover:border-[#F3D57B] hover:bg-[#3B0910]/90 active:scale-95"
    >
      {isPlaying ? (
        <>
          <Volume2 className="h-3.5 w-3.5 text-[#F3D57B]" />
          <span className="hidden sm:inline font-serif text-[11px]">Sound On</span>
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-[#D4AF37]/80" />
          <span className="hidden sm:inline font-serif text-[11px]">Music</span>
        </>
      )}
    </button>
  );
}
