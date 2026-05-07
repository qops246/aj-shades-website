'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

/* ── Trust / value tile data ── */
const trustTiles = [
  {
    id: 'veteran',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: 'Veteran Owned',
    subtitle: 'Service & Commitment',
    text: 'Marine Corps values in every project.',
    detail:
      'AJ Shades is proudly veteran-owned and operated. Our founder brings the discipline, integrity, and commitment to excellence learned through military service into every project we take on. When you work with us, you work with a team that values honor, reliability, and doing things right the first time.',
  },
  {
    id: 'experience',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
    title: '15+ Years Experience',
    subtitle: 'Proven Expertise',
    text: 'Trusted by California homeowners.',
    detail:
      'With over fifteen years of hands-on experience across Southern California, we have completed hundreds of residential and commercial installations. Our deep expertise means we anticipate challenges, recommend the best solutions, and deliver results that stand the test of time.',
  },
  {
    id: 'quality',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.746 3.746 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
    title: 'Quality Guaranteed',
    subtitle: 'Our Promise',
    text: 'We stand behind every installation.',
    detail:
      'Every AJ Shades installation is backed by our comprehensive quality guarantee. We use only premium-grade materials from trusted manufacturers and follow meticulous installation standards. If something does not meet your expectations, we make it right — no questions asked.',
  },
  {
    id: 'warranty',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    title: 'Product Warranty',
    subtitle: 'Lasting Protection',
    text: 'Premium materials, lasting protection.',
    detail:
      'Our products come with manufacturer-backed warranties covering structural integrity and finish quality. Combined with our own installation guarantee, you receive complete peace of mind knowing your investment is fully protected for years to come.',
  },
];

/* ── Centered overlay modal for trust tile details ── */
function TrustModal({
  tile,
  onClose,
}: {
  tile: (typeof trustTiles)[number];
  onClose: () => void;
}) {
  /* Lock body scroll while open */
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  /* Close on Escape */
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0"
        style={{ backgroundColor: 'rgba(15,26,47,0.5)', backdropFilter: 'blur(4px)' }}
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal card */}
      <motion.div
        className="relative w-full max-w-md rounded-2xl overflow-hidden"
        style={{
          boxShadow: '0 25px 60px -12px rgba(15,26,47,0.35), 0 8px 20px rgba(0,0,0,0.1)',
        }}
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 8 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] as const }}
      >
        {/* Red accent top edge */}
        <div className="h-1" style={{ backgroundColor: '#d63031' }} />

        {/* Header */}
        <div
          className="px-6 py-4 flex items-center justify-between"
          style={{ backgroundColor: '#1e3a5f' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'rgba(255,255,255,0.12)' }}
            >
              <div className="text-white">{tile.icon}</div>
            </div>
            <div>
              <p className="text-[15px] font-bold text-white leading-tight">{tile.title}</p>
              <p className="text-[11px] text-white/50 uppercase tracking-wider font-medium mt-0.5">
                {tile.subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full text-white/50 cursor-pointer"
            style={{ transition: 'all 150ms', backgroundColor: 'rgba(255,255,255,0.08)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.18)';
              e.currentTarget.style.color = 'rgba(255,255,255,0.9)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)';
              e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
            }}
            aria-label="Close"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="bg-white px-6 py-5">
          <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: '#4a5568' }}>
            {tile.detail}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Main About section ── */
export default function About() {
  const [activeTile, setActiveTile] = useState<string | null>(null);

  const activeTileData = trustTiles.find((t) => t.id === activeTile) ?? null;

  const handleTileClick = useCallback((id: string) => {
    setActiveTile((prev) => (prev === id ? null : id));
  }, []);

  const closeModal = useCallback(() => setActiveTile(null), []);

  return (
    <>
      <section
        id="about"
        className="py-20 sm:py-24 lg:py-32"
        style={{ backgroundColor: '#f8f9fb' }}
      >
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* ── Left — Family image ── */}
            <div className="relative flex items-center justify-center lg:pr-4">
              <div
                className="w-full max-w-md lg:max-w-none rounded-2xl overflow-hidden"
                style={{ boxShadow: '0 25px 60px -12px rgba(15,26,47,0.22)' }}
              >
                <Image
                  src="/assets/gallery/IMG_5619.jpg"
                  alt="The AJ Shades family — bringing comfort and quality to your outdoor space"
                  width={720}
                  height={540}
                  className="w-full rounded-2xl"
                  style={{
                    height: 'auto',
                    maxHeight: '520px',
                    objectFit: 'cover',
                    objectPosition: 'center 20%',
                  }}
                  quality={85}
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 80vw, 45vw"
                />
              </div>
              {/* Decorative accent bar */}
              <div
                className="absolute -bottom-2.5 left-8 right-8 h-1 rounded-full"
                style={{ backgroundColor: '#d63031', opacity: 0.6 }}
              />
            </div>

            {/* ── Right — Copy + trust tiles ── */}
            <div className="lg:pl-2">
              <p
                className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] mb-3"
                style={{ color: '#d63031' }}
              >
                About Our Family
              </p>
              <h2
                className="text-2xl sm:text-3xl lg:text-[2.5rem] font-bold mb-5 leading-[1.15]"
                style={{
                  fontFamily: 'var(--font-merriweather), Georgia, serif',
                  color: '#0f1a2f',
                }}
              >
                Built by Family.
                <br />
                Designed for Yours.
              </h2>

              <div className="space-y-3.5 mb-8">
                <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: '#4a5568' }}>
                  At AJ Shades, we believe your outdoor space should feel like an extension of
                  your home — a place where your family gathers, relaxes, and makes memories
                  under the perfect shade.
                </p>
                <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: '#4a5568' }}>
                  As a veteran-owned, family-run business with over 15 years of experience,
                  we bring the same care to your project that we bring to our own backyard.
                  Every patio cover, awning, and shade solution is installed with precision,
                  built with premium materials, and backed by our personal guarantee.
                </p>
                <p
                  className="text-sm sm:text-[15px] leading-relaxed font-medium italic"
                  style={{ color: '#1e3a5f' }}
                >
                  &ldquo;We don&apos;t just build shade — we help families enjoy the outdoors,
                  comfortably and beautifully.&rdquo;
                </p>
              </div>

              {/* ── Trust tiles ── */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {trustTiles.map((tile) => (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => handleTileClick(tile.id)}
                    className="w-full flex flex-col items-center text-center rounded-xl px-3 py-4 sm:px-4 sm:py-5 cursor-pointer"
                    style={{
                      backgroundColor: 'white',
                      boxShadow: '0 1px 4px rgba(0,0,0,0.05), 0 4px 12px rgba(0,0,0,0.04)',
                      transition: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow =
                        '0 8px 24px rgba(15,26,47,0.1), 0 3px 8px rgba(0,0,0,0.05)';
                      const iconEl = e.currentTarget.querySelector<HTMLElement>('[data-icon]');
                      if (iconEl) {
                        iconEl.style.backgroundColor = 'rgba(214,48,49,0.08)';
                        iconEl.style.color = '#d63031';
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow =
                        '0 1px 4px rgba(0,0,0,0.05), 0 4px 12px rgba(0,0,0,0.04)';
                      const iconEl = e.currentTarget.querySelector<HTMLElement>('[data-icon]');
                      if (iconEl) {
                        iconEl.style.backgroundColor = 'rgba(30,58,95,0.07)';
                        iconEl.style.color = '#1e3a5f';
                      }
                    }}
                  >
                    {/* Icon circle */}
                    <div
                      data-icon
                      className="w-11 h-11 rounded-full flex items-center justify-center mb-2.5"
                      style={{
                        backgroundColor: 'rgba(30,58,95,0.07)',
                        color: '#1e3a5f',
                        transition: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                    >
                      {tile.icon}
                    </div>
                    {/* Title */}
                    <p
                      className="text-[11px] sm:text-xs font-bold uppercase tracking-wide mb-0.5 leading-tight"
                      style={{ color: '#1e3a5f' }}
                    >
                      {tile.title}
                    </p>
                    {/* Subtitle */}
                    <p
                      className="text-[10px] sm:text-[11px] leading-snug"
                      style={{ color: '#6b7280' }}
                    >
                      {tile.text}
                    </p>
                    {/* "Learn more" hint */}
                    <span
                      className="mt-2 text-[10px] font-semibold uppercase tracking-wider"
                      style={{ color: 'rgba(30,58,95,0.35)' }}
                    >
                      Learn more
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust detail overlay modal (rendered outside section to avoid clipping) ── */}
      <AnimatePresence>
        {activeTileData && (
          <TrustModal tile={activeTileData} onClose={closeModal} />
        )}
      </AnimatePresence>
    </>
  );
}
