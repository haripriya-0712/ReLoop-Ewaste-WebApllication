"use client";

import React, { useState } from "react";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ImageGalleryProps {
  images: { id: string; url: string; alt?: string }[];
  className?: string;
}

export function ImageGallery({ images, className }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  if (!images || images.length === 0) {
    return (
      <div className={cn("aspect-square w-full rounded-lg bg-sage-100 flex items-center justify-center text-charcoal-400 border border-sage-200", className)}>
        <span className="text-xs">No image available</span>
      </div>
    );
  }

  const currentImage = images[selectedIndex] || images[0];

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {/* Main Image Frame */}
      <div className="group relative aspect-square w-full rounded-lg border border-sage-200 bg-white overflow-hidden flex items-center justify-center">
        <img
          src={currentImage.url}
          alt={currentImage.alt || "Product view"}
          className="w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
        />
        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          className="absolute bottom-3 right-3 p-2 rounded-md bg-white/90 text-charcoal-700 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
          title="Zoom image"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

      {/* Thumbnail Strip */}
      {images.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
          {images.map((img, idx) => (
            <button
              key={img.id || idx}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={cn(
                "relative aspect-square w-16 sm:w-20 rounded-md border bg-white p-1 flex-shrink-0 transition-all overflow-hidden",
                selectedIndex === idx
                  ? "border-forest-700 ring-2 ring-forest-700/20"
                  : "border-sage-200 hover:border-sage-400 opacity-70 hover:opacity-100"
              )}
            >
              <img
                src={img.url}
                alt={img.alt || `Thumb ${idx + 1}`}
                className="w-full h-full object-contain"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-forest-900/90 backdrop-blur-sm flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/20 text-white hover:bg-white/40 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))
                }
                className="absolute left-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/30 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))
                }
                className="absolute right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/30 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div className="max-w-3xl max-h-[85vh] p-2">
            <img
              src={currentImage.url}
              alt={currentImage.alt || "Fullscreen view"}
              className="max-h-[80vh] w-auto max-w-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
}

