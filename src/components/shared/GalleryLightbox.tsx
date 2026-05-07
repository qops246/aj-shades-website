'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LightboxImage {
  src: string;
  alt: string;
}

const GALLERY_IMAGES: LightboxImage[] = [
  { src: '/assets/gallery/image31 Firefly Upscaler 4x scale.jpg', alt: 'Retractable awning over patio at night' },
  { src: '/assets/gallery/Alumawood-Patio-Cover-Ceiling-Fans-scaled Firefly Upscaler 2x scale.jpg', alt: 'Alumawood patio cover with ceiling fans' },
  { src: '/assets/gallery/Insulated-Roof-Aluminum-Patio-Cover-Slate_White-Graphite_White-Modern-Downspout-in-Orange-Countyb.jpg', alt: 'Modern insulated patio cover' },
  { src: '/assets/gallery/image22b Firefly Upscaler 2x scale.jpg', alt: 'Retractable shade over modern pool area' },
  { src: '/assets/gallery/_f829855d-1d5b-487b-98ce-33777b054679 Firefly Upscaler 4x scale.jpg', alt: 'Motorized exterior shades on patio' },
];

export default function GalleryLightbox() {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<number>).detail;
      setIndex(typeof detail === 'number' ? detail : 0);
    };
    window.addEventListener('open-gallery-lightbox', handler);
    return () => window.removeEventListener('open-gallery-lightbox', handler);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const close = useCallback(() => setIndex(null), []);

  const prev = useCallback(() => {
    setIndex((i) => (i !== null ? (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length : null));
  }, []);

  const next = useCallback(() => {
    setIndex((i) => (i !== null ? (i + 1) % GALLERY_IMAGES.length : null));
  }, []);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  }, [close, prev, next]);

  useEffect(() => {
    if (open) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [open, handleKeyDown]);

  if (!open) return null;

  const current = GALLERY_IMAGES[index!];

  return (
    <AnimatePresence>
      <motion.div
        key="lightbox-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[999] flex items-center justify-center"
        style={{ backgroundColor: '#000' }}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        {/* Close button */}
        <button
          onClick={close}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full text-white/70 hover:text-white"
          style={{ backgroundColor: 'rgba(255,255,255,0.1)', transition: 'all 150ms' }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; }}
          aria-label="Close lightbox"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Counter */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 text-sm text-white/60 font-medium">
          {index! + 1} / {GALLERY_IMAGES.length}
        </div>

        {/* Prev button */}
        <button
          onClick={prev}
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full text-white/70 hover:text-white"
          style={{ backgroundColor: 'rgba(255,255,255,0.1)', transition: 'all 150ms' }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; }}
          aria-label="Previous image"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        {/* Next button */}
        <button
          onClick={next}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full text-white/70 hover:text-white"
          style={{ backgroundColor: 'rgba(255,255,255,0.1)', transition: 'all 150ms' }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; }}
          aria-label="Next image"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>

        {/* Image container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.src}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="w-[90vw] h-[70vh] sm:w-[80vw] sm:h-[75vh] max-w-5xl flex items-center justify-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.src}
              alt={current.alt}
              className="max-w-full max-h-full object-contain"
            />
          </motion.div>
        </AnimatePresence>

        {/* Caption */}
        <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-white/60 text-center max-w-md px-4">
          {current.alt}
        </p>
      </motion.div>
    </AnimatePresence>
  );
}
