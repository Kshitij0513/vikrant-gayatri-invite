"use client";

import { useCallback, useState } from "react";
import { AudioToggle } from "@/components/AudioToggle";
import { PaperGrainOverlay } from "@/components/PaperGrainOverlay";
import { PetalShower } from "@/components/PetalShower";
import { Preloader } from "@/components/Preloader";
import { PreWeddingRibbon } from "@/components/PreWeddingRibbon";
import { CelebrationsCard } from "@/components/cards/CelebrationsCard";
import { ClosingCard } from "@/components/cards/ClosingCard";
import { GalleryCard } from "@/components/cards/GalleryCard";
import { GaneshCard } from "@/components/cards/GaneshCard";
import { InviteNoteCard } from "@/components/cards/InviteNoteCard";
import { ScrollInviteCard } from "@/components/cards/ScrollInviteCard";

export default function HomePage() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [petalActive, setPetalActive] = useState(false);
  const [petalTriggerKey, setPetalTriggerKey] = useState(0);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const handleScrollUnroll = useCallback(() => {
    setPetalTriggerKey((k) => k + 1);
    setPetalActive(true);
    window.dispatchEvent(new Event("wedding:start-ambient"));
  }, []);

  const handlePetalsFinish = useCallback(() => {
    setPetalActive(false);
  }, []);

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[radial-gradient(ellipse_at_50%_20%,#3B0910_0%,#260409_55%,#1F0307_100%)]">
      {/* Subtle Desktop Outer Velvet Framing Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 hidden sm:block bg-[radial-gradient(circle_at_50%_50%,transparent_28%,rgba(12,1,3,0.72)_100%)]"
      />

      {/* Tactile Fine Cotton Paper Grain Overlay */}
      <PaperGrainOverlay />

      {/* Minimal Floating Gold Ambient Audio Toggle */}
      <AudioToggle />

      {/* Bespoke GV Monogram Preloader with Dual Velvet Split */}
      {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}

      {/* 7-Second Rose & Marigold Petal Shower */}
      <PetalShower
        active={petalActive}
        triggerKey={petalTriggerKey}
        onFinish={handlePetalsFinish}
      />

      {/* Mobile-First Vertical 9:16 Editorial Card Flow */}
      <main className="relative z-10 mx-auto flex w-full max-w-[430px] flex-col gap-6 px-3 py-4 sm:py-8">
        {/* Card 1: Shri Ganesh Blessing */}
        <GaneshCard ready={preloaderDone} />

        {/* Graceful Gliding Pre-Wedding Ribbon 1 */}
        <PreWeddingRibbon />

        {/* Card 2: Interactive Scroll Unroll & Petal Shower */}
        <ScrollInviteCard onUnroll={handleScrollUnroll} />

        {/* Card 3: Invitation Note & Dress Code Preface */}
        <InviteNoteCard />

        {/* Graceful Gliding Pre-Wedding Ribbon 2 (Reverse Flow) */}
        <PreWeddingRibbon reverse />

        {/* Card 4: The Celebrations (Snap Carousel + Modal) */}
        <CelebrationsCard />

        {/* Card 5: Pre-Wedding Spotlight Carousel & Editorial Masonry */}
        <GalleryCard />

        {/* Card 6: Closing Blessing & Venue */}
        <ClosingCard />
      </main>
    </div>
  );
}
