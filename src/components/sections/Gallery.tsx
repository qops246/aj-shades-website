'use client';

import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  { src: '/assets/gallery/image31 Firefly Upscaler 4x scale.jpg', alt: 'Retractable awning over patio at night' },
  { src: '/assets/gallery/Alumawood-Patio-Cover-Ceiling-Fans-scaled Firefly Upscaler 2x scale.jpg', alt: 'Alumawood patio cover with ceiling fans' },
  { src: '/assets/gallery/Insulated-Roof-Aluminum-Patio-Cover-Slate_White-Graphite_White-Modern-Downspout-in-Orange-Countyb.jpg', alt: 'Modern insulated patio cover' },
  { src: '/assets/gallery/image22b Firefly Upscaler 2x scale.jpg', alt: 'Retractable shade over modern pool area' },
  { src: '/assets/gallery/_f829855d-1d5b-487b-98ce-33777b054679 Firefly Upscaler 4x scale.jpg', alt: 'Motorized exterior shades on patio' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 sm:py-24 lg:py-28 bg-white">
      <div className="container-max">
        {/* Heading */}
        <div className="text-center mb-12 sm:mb-14">
          <p
            className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: '#d63031' }}
          >
            Our Work
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold"
            style={{
              fontFamily: 'var(--font-merriweather), Georgia, serif',
              color: '#0f1a2f',
            }}
          >
            Recent Projects
          </h2>
        </div>

        {/* Image grid — using native img to avoid Next.js Image renderer freeze in dev */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {projects.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="relative aspect-[4/3] overflow-hidden rounded-lg group cursor-pointer"
              onClick={() => window.dispatchEvent(new CustomEvent('open-gallery-lightbox', { detail: i }))}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 flex items-center justify-center"
                style={{
                  background: 'linear-gradient(to top, rgba(15,26,47,0.5), transparent)',
                  transition: 'opacity 300ms',
                }}
              >
                <svg className="w-8 h-8 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View Gallery CTA */}
        <div className="text-center mt-10">
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('open-gallery-lightbox', { detail: 0 }))}
            className="inline-flex items-center justify-center rounded px-6 py-3 text-sm font-bold uppercase tracking-wider"
            style={{
              border: '2px solid #1e3a5f',
              color: '#1e3a5f',
              transition: 'all 200ms',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#1e3a5f';
              e.currentTarget.style.color = '#fff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#1e3a5f';
            }}
          >
            View Gallery
          </button>
        </div>
      </div>
    </section>
  );
}
