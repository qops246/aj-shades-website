'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import HousecallProLeadForm from './HousecallProLeadForm';

type ModalMode = 'quote' | 'contact';

const MODAL_CONFIG = {
  quote: {
    title: 'Get a Free Quote',
    subtitle: "Tell us about your project and we’ll get back to you within 24 hours.",
    submitLabel: 'Request My Free Quote',
    successMessage: "We’ve received your request and will be in touch within 24 hours.",
    trustLine: 'No spam, no obligation. Your information stays private.',
  },
  contact: {
    title: 'Contact AJ Shades',
    subtitle: 'Have questions or want to learn more? We’d love to hear from you.',
    submitLabel: 'Send Message',
    successMessage: "Thanks for reaching out! We’ll get back to you shortly.",
    trustLine: 'We typically respond within one business day.',
  },
} as const;

const inputStyle = {
  borderColor: '#e2e8f0',
  color: '#2d3436',
  transition: 'border-color 150ms, box-shadow 150ms',
};

function focusInput(e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
  e.currentTarget.style.borderColor = '#1e3a5f';
  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(30,58,95,0.1)';
}

function blurInput(e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
  e.currentTarget.style.borderColor = '#e2e8f0';
  e.currentTarget.style.boxShadow = 'none';
}

export default function QuoteModal() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<ModalMode>('quote');
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const openQuote = () => {
      setMode('quote');
      setOpen(true);
      setSubmitted(false);
      formRef.current?.reset();
    };
    const openContact = () => {
      setMode('contact');
      setOpen(true);
      setSubmitted(false);
      formRef.current?.reset();
    };
    window.addEventListener('open-quote-modal', openQuote);
    window.addEventListener('open-contact-modal', openContact);
    return () => {
      window.removeEventListener('open-quote-modal', openQuote);
      window.removeEventListener('open-contact-modal', openContact);
    };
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

  const close = useCallback(() => setOpen(false), []);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    const entries = Object.fromEntries(data.entries());
    console.log(`${mode} form submitted:`, entries);
    setSubmitted(true);
  };

  const config = MODAL_CONFIG[mode];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{
            backgroundColor: 'rgba(15,26,47,0.7)',
            backdropFilter: 'blur(4px)',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <motion.div
            key={mode}
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] as const }}
            role="dialog"
            aria-modal="true"
            aria-label={config.title}
            className="relative w-full max-w-lg rounded-2xl overflow-hidden flex flex-col"
            style={{
              backgroundColor: 'white',
              boxShadow: '0 25px 60px -12px rgba(0,0,0,0.35)',
              maxHeight: '90vh',
            }}
          >
            {/* Header band */}
            <div
              className="shrink-0 px-6 py-5 sm:px-8 sm:py-6"
              style={{ backgroundColor: '#1e3a5f' }}
            >
              <div className="flex items-center justify-between gap-4">
                {mode === 'quote' ? (
                  /* Quote: brand logo only — the Housecall Pro form supplies the
                     "Get a Free Quote" title + description, so we don't duplicate it. */
                  <Image
                    src="/assets/logos/LOGOS_logo_horizontal.png"
                    alt="AJ Shades"
                    width={780}
                    height={289}
                    className="h-9 sm:h-10 w-auto"
                    priority
                  />
                ) : (
                  <div>
                    <h3
                      className="text-lg sm:text-xl font-bold text-white"
                      style={{
                        fontFamily: 'var(--font-merriweather), Georgia, serif',
                      }}
                    >
                      {config.title}
                    </h3>
                    <p
                      className="text-xs sm:text-sm mt-1"
                      style={{ color: 'rgba(255,255,255,0.7)' }}
                    >
                      {config.subtitle}
                    </p>
                  </div>
                )}
                <button
                  onClick={close}
                  className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-white/70 hover:text-white"
                  style={{
                    transition: 'all 150ms',
                    backgroundColor: 'rgba(255,255,255,0.08)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      'rgba(255,255,255,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor =
                      'rgba(255,255,255,0.08)';
                  }}
                  aria-label="Close"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Body — scrolls vertically; header stays fixed. Card is capped at 90vh. */}
            <div
              className={`flex-1 overflow-y-auto overflow-x-hidden ${
                mode === 'quote'
                  ? 'px-4 py-4 sm:px-5 sm:py-5'
                  : 'px-6 py-6 sm:px-8 sm:py-7'
              }`}
            >
              {mode === 'quote' ? (
                /* Official Housecall Pro Lead Capture embed */
                <HousecallProLeadForm />
              ) : !submitted ? (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  {/* Hidden field to identify form mode */}
                  <input type="hidden" name="formType" value={mode} />

                  {/* CONTACT MODE FIELDS */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                      style={{ color: '#1e3a5f' }}
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none"
                      style={inputStyle}
                      onFocus={focusInput}
                      onBlur={blurInput}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                      style={{ color: '#1e3a5f' }}
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none"
                      style={inputStyle}
                      onFocus={focusInput}
                      onBlur={blurInput}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                      style={{ color: '#1e3a5f' }}
                    >
                      Phone
                      <span
                        className="ml-1.5 text-[10px] font-normal normal-case tracking-normal"
                        style={{ color: '#94a3b8' }}
                      >
                        (optional)
                      </span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="(555) 123-4567"
                      className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none"
                      style={inputStyle}
                      onFocus={focusInput}
                      onBlur={blurInput}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                      style={{ color: '#1e3a5f' }}
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="How can we help?"
                      className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none resize-none"
                      style={inputStyle}
                      onFocus={focusInput}
                      onBlur={blurInput}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full rounded-lg px-6 py-3 text-sm font-bold uppercase tracking-wider text-white"
                    style={{
                      backgroundColor: '#d63031',
                      transition: 'all 200ms',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#b91c1c';
                      e.currentTarget.style.transform = 'translateY(-1px)';
                      e.currentTarget.style.boxShadow =
                        '0 4px 14px rgba(214,48,49,0.35)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#d63031';
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    {config.submitLabel}
                  </button>

                  <p
                    className="text-center text-[11px] pt-1"
                    style={{ color: '#94a3b8' }}
                  >
                    {config.trustLine}
                  </p>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-center py-8"
                >
                  <motion.div
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: 'spring',
                      stiffness: 200,
                      damping: 15,
                      delay: 0.1,
                    }}
                    className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: 'rgba(39,174,96,0.1)' }}
                  >
                    <svg
                      className="w-7 h-7"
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
                  </motion.div>
                  <h4
                    className="text-lg font-bold mb-2"
                    style={{
                      fontFamily:
                        'var(--font-merriweather), Georgia, serif',
                      color: '#0f1a2f',
                    }}
                  >
                    Thank You!
                  </h4>
                  <p className="text-sm mb-6" style={{ color: '#4a5568' }}>
                    {config.successMessage}
                  </p>
                  <button
                    onClick={close}
                    className="rounded-lg px-6 py-2.5 text-sm font-semibold"
                    style={{
                      backgroundColor: '#f0f4f8',
                      color: '#1e3a5f',
                      transition: 'background 150ms',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#e2e8f0';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#f0f4f8';
                    }}
                  >
                    Close
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
