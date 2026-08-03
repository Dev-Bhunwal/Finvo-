"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LogoRevealOverlay() {
  const [isZooming, setIsZooming] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    // Skip video on mobile devices / screens (< 640px)
    if (typeof window !== "undefined" && window.innerWidth < 640) {
      setIsDone(true);
      return;
    }

    // Autoplay video immediately on mount for tabs and desktop
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Autoplay attempt:", err);
      });
    }
  }, []);

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      const duration = videoRef.current.duration;
      if (duration && !isNaN(duration)) {
        const zoomDelay = Math.max(0, (duration - 1.0) * 1000);
        const doneDelay = duration * 1000;

        setTimeout(() => {
          setIsZooming(true);
        }, zoomDelay);

        setTimeout(() => {
          setIsDone(true);
        }, doneDelay);
      }
    }
  };

  if (isDone) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="full-screen-video-reveal"
        initial={{ opacity: 1, scale: 1 }}
        animate={{
          opacity: isZooming ? 0 : 1,
          scale: isZooming ? 2.5 : 1,
          filter: isZooming ? "blur(16px)" : "blur(0px)",
        }}
        transition={{
          duration: isZooming ? 1.0 : 0.2,
          ease: [0.4, 0, 0.2, 1],
        }}
        className="fixed inset-0 w-screen h-screen z-[99999] bg-[#dce0e5] overflow-hidden pointer-events-none select-none hidden sm:flex items-center justify-center"
      >
        <video
          ref={videoRef}
          src="/video/newfinal.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={handleLoadedMetadata}
          className="w-full h-full object-contain sm:object-cover"
          onEnded={() => setIsDone(true)}
        />
      </motion.div>
    </AnimatePresence>
  );
}
