"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LogoRevealOverlay() {
  const [isZooming, setIsZooming] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    // Autoplay video immediately on mount
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Autoplay attempt:", err);
      });
    }

    // Trigger Zoom-In effect at 3.8s (last ~1 second of 5s video)
    const zoomTimer = setTimeout(() => {
      setIsZooming(true);
    }, 3800);

    // Complete reveal & land on page at 5.0s
    const doneTimer = setTimeout(() => {
      setIsDone(true);
    }, 5000);

    return () => {
      clearTimeout(zoomTimer);
      clearTimeout(doneTimer);
    };
  }, []);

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
        className="fixed inset-0 w-screen h-screen z-[99999] bg-[#dce0e5] overflow-hidden pointer-events-none select-none flex items-center justify-center"
      >
        <video
          ref={videoRef}
          src="/video/logo-reveal.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-contain sm:object-cover"
          onEnded={() => setIsDone(true)}
        />
      </motion.div>
    </AnimatePresence>
  );
}
