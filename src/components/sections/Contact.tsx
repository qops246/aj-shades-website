'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-20" style={{ backgroundColor: '#1e3a5f' }}>
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: '#d63031' }}>
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </div>
              <h2
                className="text-xl sm:text-2xl font-bold text-white"
                style={{ fontFamily: 'var(--font-merriweather), Georgia, serif' }}
              >
                Ready to Enhance Your Outdoor Space?
              </h2>
            </div>
            <p className="text-sm sm:text-base" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Let&apos;s bring your vision to life. Contact us today for a free consultation.
            </p>
          </div>

          <button
            onClick={() => window.dispatchEvent(new Event('open-quote-modal'))}
            className="shrink-0 inline-flex items-center justify-center rounded px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white"
            style={{
              backgroundColor: '#d63031',
              transition: 'all 200ms',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#b91c1c'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#d63031'; }}
          >
            Get a Free Quote
          </button>
        </motion.div>
      </div>
    </section>
  );
}
