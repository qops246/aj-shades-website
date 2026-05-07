'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICES } from '@/data/services';

export default function ServiceDetailModal() {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<number>).detail;
      setIndex(typeof detail === 'number' ? detail : 0);
    };
    window.addEventListener('open-service-modal', handler);
    return () => window.removeEventListener('open-service-modal', handler);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = useCallback(() => setIndex(null), []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    },
    [close],
  );

  useEffect(() => {
    if (open) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [open, handleKeyDown]);

  const openQuote = useCallback(() => {
    close();
    setTimeout(() => window.dispatchEvent(new Event('open-quote-modal')), 250);
  }, [close]);

  if (!open) return null;

  const svc = SERVICES[index!];

  return (
    <AnimatePresence>
      <motion.div
        key="service-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4"
        style={{
          backgroundColor: 'rgba(15,26,47,0.75)',
          backdropFilter: 'blur(6px)',
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <motion.div
          key={svc.title}
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="relative w-full max-w-3xl rounded-2xl overflow-hidden"
          style={{
            backgroundColor: 'white',
            boxShadow: '0 30px 70px -12px rgba(0,0,0,0.4)',
            maxHeight: '90vh',
          }}
        >
          {/* Close button */}
          <button
            onClick={close}
            className="absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center rounded-full text-white/80 hover:text-white"
            style={{
              backgroundColor: 'rgba(0,0,0,0.3)',
              backdropFilter: 'blur(4px)',
              transition: 'all 150ms',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.3)';
            }}
            aria-label="Close"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Scrollable content */}
          <div className="overflow-y-auto" style={{ maxHeight: '90vh' }}>
            {/* Hero image with video badge */}
            <div className="relative w-full" style={{ height: '260px' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={svc.heroImage}
                alt={svc.title}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(15,26,47,0.7) 0%, rgba(15,26,47,0.1) 50%, transparent 100%)',
                }}
              />

              {/* Video badge — subtle overlay on image */}
              {svc.videoUrl ? (
                <a
                  href={svc.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-[11px] font-semibold uppercase tracking-wider"
                  style={{
                    backgroundColor: 'rgba(0,0,0,0.45)',
                    backdropFilter: 'blur(6px)',
                    transition: 'background-color 150ms',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(214,48,49,0.85)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.45)';
                  }}
                >
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Watch Video
                </a>
              ) : (
                <span
                  className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white/70 text-[10px] font-medium uppercase tracking-wider"
                  style={{
                    backgroundColor: 'rgba(0,0,0,0.35)',
                    backdropFilter: 'blur(6px)',
                  }}
                >
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Video coming soon
                </span>
              )}

              {/* Title overlay on image */}
              <div className="absolute bottom-0 left-0 right-0 px-6 sm:px-8 pb-5">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.15)',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    <Image src={svc.icon} alt="" width={24} height={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-white/60">
                      {svc.tagline}
                    </p>
                    <h3
                      className="text-xl sm:text-2xl font-bold text-white"
                      style={{ fontFamily: 'var(--font-merriweather), Georgia, serif' }}
                    >
                      {svc.title}
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Body content */}
            <div className="px-6 sm:px-8 py-6">
              {/* Description */}
              <p
                className="text-sm sm:text-base leading-relaxed mb-5"
                style={{ color: '#4a5568' }}
              >
                {svc.description}
              </p>

              {/* Features */}
              <div className="mb-6">
                <h4
                  className="text-xs font-bold uppercase tracking-wider mb-3"
                  style={{ color: '#1e3a5f' }}
                >
                  Key Features
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {svc.features.map((f) => (
                    <div key={f} className="flex items-start gap-2.5">
                      <svg
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: '#27ae60' }}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 12.75l6 6 9-13.5"
                        />
                      </svg>
                      <span className="text-sm" style={{ color: '#4a5568' }}>
                        {f}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gallery strip */}
              {svc.galleryImages.length > 0 && (
                <div className="mb-6">
                  <h4
                    className="text-xs font-bold uppercase tracking-wider mb-3"
                    style={{ color: '#1e3a5f' }}
                  >
                    Project Gallery
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {svc.galleryImages.map((img) => (
                      <div
                        key={img}
                        className="rounded-xl overflow-hidden"
                        style={{ aspectRatio: '16/10' }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img}
                          alt={`${svc.title} installation`}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA — compact, not overpowering */}
              <div
                className="flex items-center justify-between pt-5"
                style={{ borderTop: '1px solid #f0f0f0' }}
              >
                <p className="text-sm" style={{ color: '#94a3b8' }}>
                  Ready to get started?
                </p>
                <button
                  onClick={openQuote}
                  className="inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                  style={{
                    backgroundColor: '#d63031',
                    transition: 'all 200ms',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#b91c1c';
                    e.currentTarget.style.boxShadow =
                      '0 4px 12px rgba(214,48,49,0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#d63031';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  Get a Free Quote
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
