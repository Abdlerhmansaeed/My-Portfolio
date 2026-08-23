"use client";

import React, { useState, useEffect, useCallback, useRef, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageLightboxProps {
  images: string[];
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export function ImageLightbox({
  images,
  initialIndex = 0,
  isOpen,
  onClose,
  title,
}: ImageLightboxProps) {
  const validImages = useMemo(() => {
    return Array.isArray(images)
      ? images.filter((img): img is string => typeof img === "string" && img.trim().length > 0)
      : [];
  }, [images]);

  const [currentIndex, setCurrentIndex] = useState(
    Math.max(0, Math.min(initialIndex, Math.max(0, validImages.length - 1)))
  );
  const [zoom, setZoom] = useState(1);
  const thumbnailsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && validImages.length > 0) {
      const safeInit = Math.max(0, Math.min(initialIndex, validImages.length - 1));
      setCurrentIndex(safeInit);
      setZoom(1);
    }
  }, [isOpen, initialIndex, validImages.length]);

  const handlePrev = useCallback(() => {
    if (validImages.length <= 1) return;
    setZoom(1);
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : validImages.length - 1));
  }, [validImages.length]);

  const handleNext = useCallback(() => {
    if (validImages.length <= 1) return;
    setZoom(1);
    setCurrentIndex((prev) => (prev < validImages.length - 1 ? prev + 1 : 0));
  }, [validImages.length]);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.5, 3));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.5, 1));
  const handleResetZoom = () => setZoom(1);

  // Keyboard Navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "Escape":
          onClose();
          break;
        case "ArrowLeft":
          handlePrev();
          break;
        case "ArrowRight":
          handleNext();
          break;
        case "+":
        case "=":
          handleZoomIn();
          break;
        case "-":
          handleZoomOut();
          break;
        case "0":
          handleResetZoom();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handlePrev, handleNext, onClose]);

  // Scroll active thumbnail into view
  useEffect(() => {
    if (thumbnailsRef.current && validImages.length > 0) {
      const activeEl = thumbnailsRef.current.children[currentIndex] as HTMLElement;
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    }
  }, [currentIndex, validImages.length]);

  if (!isOpen || validImages.length === 0) return null;

  const safeIndex = Math.max(0, Math.min(currentIndex, validImages.length - 1));
  const currentImage = validImages[safeIndex];

  if (!currentImage) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex flex-col justify-between bg-black/95 backdrop-blur-2xl select-none"
        onClick={onClose}
      >
        {/* Top Bar / Header */}
        <div
          className="flex items-center justify-between px-4 sm:px-8 py-4 border-b border-white/10 bg-neutral-950/80 backdrop-blur-md z-10"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wider text-white">
              {String(safeIndex + 1).padStart(2, "0")} / {String(validImages.length).padStart(2, "0")}
            </span>
            {title && (
              <h4 className="text-sm sm:text-base font-medium text-neutral-200 truncate max-w-[200px] sm:max-w-md">
                {title}
              </h4>
            )}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1">
              <button
                onClick={handleZoomOut}
                disabled={zoom <= 1}
                title="Zoom Out (-)"
                className="rounded-full p-2 text-neutral-300 transition hover:bg-white/10 hover:text-white disabled:opacity-30"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="px-2 text-xs font-medium text-neutral-300 min-w-[42px] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                onClick={handleZoomIn}
                disabled={zoom >= 3}
                title="Zoom In (+)"
                className="rounded-full p-2 text-neutral-300 transition hover:bg-white/10 hover:text-white disabled:opacity-30"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              {zoom > 1 && (
                <button
                  onClick={handleResetZoom}
                  title="Reset Zoom (0)"
                  className="rounded-full p-2 text-neutral-300 transition hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              onClick={onClose}
              title="Close (Esc)"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:scale-105 hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Main Image Stage */}
        <div
          className="relative flex flex-1 items-center justify-center overflow-hidden p-2 sm:p-6"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Navigation Arrows */}
          {validImages.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                title="Previous Image (Left Arrow)"
                className="absolute left-3 sm:left-8 z-20 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-white/20 bg-neutral-900/80 text-white shadow-2xl backdrop-blur-md transition hover:scale-110 hover:bg-neutral-800 hover:border-white/40"
              >
                <ChevronLeft className="h-6 w-6 sm:h-7 sm:w-7" />
              </button>

              <button
                onClick={handleNext}
                title="Next Image (Right Arrow)"
                className="absolute right-3 sm:right-8 z-20 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-white/20 bg-neutral-900/80 text-white shadow-2xl backdrop-blur-md transition hover:scale-110 hover:bg-neutral-800 hover:border-white/40"
              >
                <ChevronRight className="h-6 w-6 sm:h-7 sm:w-7" />
              </button>
            </>
          )}

          {/* Active Image with Zoom and Pan */}
          <div className="relative flex h-full w-full items-center justify-center">
            <motion.div
              key={safeIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: zoom }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              drag={zoom > 1}
              dragConstraints={{ left: -300, right: 300, top: -200, bottom: 200 }}
              className={cn(
                "relative max-h-[70vh] sm:max-h-[75vh] w-full max-w-6xl aspect-[16/10] sm:aspect-[16/9] flex items-center justify-center",
                zoom > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-default"
              )}
            >
              {currentImage && (
                <Image
                  src={currentImage}
                  alt={`${title || "Screenshot"} ${safeIndex + 1}`}
                  fill
                  priority
                  className="object-contain drop-shadow-2xl"
                />
              )}
            </motion.div>
          </div>
        </div>

        {/* Bottom Thumbnails Strip */}
        {validImages.length > 1 && (
          <div
            className="border-t border-white/10 bg-neutral-950/90 px-4 py-3 backdrop-blur-md z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              ref={thumbnailsRef}
              className="flex items-center justify-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar py-1 max-w-5xl mx-auto"
            >
              {validImages.map((img, idx) => {
                if (!img) return null;
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={`${img}-${idx}`}
                    onClick={() => {
                      setZoom(1);
                      setCurrentIndex(idx);
                    }}
                    className={cn(
                      "relative h-14 w-20 sm:h-16 sm:w-28 shrink-0 overflow-hidden rounded-xl border transition duration-200",
                      isActive
                        ? "border-white ring-2 ring-white/50 scale-105 shadow-lg bg-white/10"
                        : "border-white/10 opacity-50 hover:opacity-100 hover:border-white/30 bg-neutral-900"
                    )}
                  >
                    <Image
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
