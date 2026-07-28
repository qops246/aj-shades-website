'use client';

import React from 'react';
import Image from 'next/image';

const valueProps = [
  {
    icon: '/assets/icons/icons_quality.svg',
    title: 'Quality',
    text: 'Top-tier materials and components.',
  },
  {
    icon: '/assets/icons/icons_precision.svg',
    title: 'Precision',
    text: 'Expertly installed with attention to every detail.',
  },
  {
    icon: '/assets/icons/icons_comfort.svg',
    title: 'Craftsmanship',
    text: 'Built with care, precision, and premium materials.',
  },
];

export default function Hero() {
  return (
    <section id="home" className="relative w-full overflow-hidden">
      {/* Hero image band — soft reveal with subtle scale */}
      <div className="absolute inset-0 -z-10 hero-bg-reveal">
        <Image
          src="/assets/gallery/Insulated-Roof-Aluminum-Patio-Cover-Slate_White-Graphite_White-Modern-Downspout-in-Orange-Countyb.jpg"
          alt="Modern patio cover installation by AJ Shades"
          fill
          className="object-cover object-center"
          priority
          quality={85}
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.93) 40%, rgba(255,255,255,0.6) 65%, rgba(255,255,255,0.15) 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="container-max relative z-10 py-20 sm:py-24 lg:py-32">
        <div className="max-w-2xl">
          <div className="space-y-5">
            {/* Tagline */}
            <p
              className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] hero-fade-up"
              style={{ color: '#1e3a5f', animationDelay: '0.4s' }}
            >
              Designed for the way you live outside
            </p>

            {/* Headline */}
            <div className="hero-slide-left" style={{ animationDelay: '0.55s' }}>
              <h1
                className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold leading-[1.1] tracking-tight text-balance"
                style={{
                  fontFamily: 'var(--font-merriweather), Georgia, serif',
                  color: '#0f1a2f',
                }}
              >
                Motorized Retractable Awnings &amp; Power Screens for Southern
                California Homes
              </h1>
            </div>

            {/* Sub-headline */}
            <p
              className="text-base sm:text-lg leading-relaxed max-w-xl hero-fade-up"
              style={{ color: '#4a5568', animationDelay: '0.7s' }}
            >
              Veteran-owned, family-run, built to do it once and do it right.
              Free in-home estimates from a licensed California contractor.
            </p>

            {/* Value props row */}
            <div
              className="grid grid-cols-3 gap-4 sm:gap-8 pt-4 pb-2 hero-fade-up"
              style={{ animationDelay: '0.85s' }}
            >
              {valueProps.map((vp) => (
                <div key={vp.title} className="flex flex-col items-center text-center">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 mb-2 relative">
                    <Image
                      src={vp.icon}
                      alt={vp.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <p
                    className="text-xs sm:text-sm font-bold uppercase tracking-wide"
                    style={{ color: '#1e3a5f' }}
                  >
                    {vp.title}
                  </p>
                  <p className="text-[11px] sm:text-xs mt-1 leading-snug" style={{ color: '#4a5568' }}>
                    {vp.text}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA — light text link to services */}
            <div className="pt-3 hero-fade-up" style={{ animationDelay: '1.05s' }}>
              <a
                href="#services"
                className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider"
                style={{
                  color: '#1e3a5f',
                  transition: 'color 200ms',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#d63031';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#1e3a5f';
                }}
              >
                Explore Our Services
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
