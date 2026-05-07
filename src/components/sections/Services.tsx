'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { SERVICES } from '@/data/services';

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.4, 0, 0.2, 1] as const },
  }),
};

export default function Services() {
  const openModal = (i: number) => {
    window.dispatchEvent(new CustomEvent('open-service-modal', { detail: i }));
  };

  return (
    <section
      id="services"
      className="py-20 sm:py-24 lg:py-28"
      style={{ backgroundColor: '#fafafa' }}
    >
      <div className="container-max">
        {/* Section heading */}
        <div className="text-center mb-14 sm:mb-16">
          <p
            className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: '#d63031' }}
          >
            What We Do
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold"
            style={{
              fontFamily: 'var(--font-merriweather), Georgia, serif',
              color: '#0f1a2f',
            }}
          >
            Shades &amp; Awnings Solutions
          </h2>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {SERVICES.map((svc, i) => (
            <motion.div
              key={svc.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="group relative flex flex-col items-center text-center rounded-2xl px-5 py-6"
              style={{
                backgroundColor: 'white',
                boxShadow:
                  '0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(15,26,47,0.06)',
                transition: 'all 350ms cubic-bezier(0.4,0,0.2,1)',
                border: '1px solid rgba(226,232,240,0.6)',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.transform = 'translateY(-4px)';
                el.style.boxShadow =
                  '0 4px 12px rgba(0,0,0,0.06), 0 16px 32px rgba(15,26,47,0.1)';
                el.style.borderColor = 'rgba(30,58,95,0.1)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.transform = 'translateY(0)';
                el.style.boxShadow =
                  '0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(15,26,47,0.06)';
                el.style.borderColor = 'rgba(226,232,240,0.6)';
              }}
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 mb-4 relative">
                <Image src={svc.icon} alt={svc.title} fill className="object-contain" />
              </div>

              <h3
                className="text-sm sm:text-[15px] font-bold uppercase tracking-wide mb-2"
                style={{
                  color: '#1e3a5f',
                  fontFamily: 'var(--font-inter), system-ui, sans-serif',
                }}
              >
                {svc.title}
              </h3>

              <p
                className="text-[13px] leading-relaxed mb-4"
                style={{ color: '#4a5568' }}
              >
                {svc.text}
              </p>

              {/* Learn More — clean text link */}
              <button
                onClick={() => openModal(i)}
                className="mt-auto inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider"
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
                Learn More
                <svg
                  className="w-3.5 h-3.5"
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
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
