'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact', action: 'contact-modal' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(true);
  const [ctaReady, setCtaReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setCtaReady(true), 550);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const contactSection = document.getElementById('contact');
    if (!contactSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => setCtaVisible(!entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(contactSection);
    return () => observer.disconnect();
  }, []);

  const scrollTo = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    const action = e.currentTarget.dataset.action;

    if (action === 'contact-modal') {
      window.dispatchEvent(new Event('open-contact-modal'));
      setMenuOpen(false);
      return;
    }

    if (href) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  }, []);

  return (
    <header
      className="sticky top-0 z-50 w-full header-entrance"
      style={{
        backgroundColor: 'rgba(30,58,95,0.97)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div className="container-max">
        <div className="flex items-center justify-between h-[68px] sm:h-20">
          {/* Logo — "shade drop" entrance */}
          <a href="#home" onClick={scrollTo} className="shrink-0 logo-drop">
            <Image
              src="/assets/logos/LOGOS_logo_horizontal.png"
              alt="AJ Shades — Designed for the Way You Live Outside"
              width={780}
              height={289}
              className="h-10 sm:h-12 lg:h-14 w-auto"
              priority
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_ITEMS.map((item, i) => (
              <a
                key={item.label}
                href={item.href}
                data-action={item.action}
                onClick={scrollTo}
                className="nav-fade-in px-3 lg:px-4 py-2 text-sm text-white/90 font-medium hover:text-white relative group"
                style={{ transition: 'color 200ms', animationDelay: `${0.25 + i * 0.05}s` }}
              >
                {item.label}
                <span
                  className="absolute left-3 lg:left-4 right-3 lg:right-4 bottom-0 h-[2px] bg-red-500 scale-x-0 group-hover:scale-x-100 origin-left"
                  style={{ transition: 'transform 250ms cubic-bezier(0.4,0,0.2,1)' }}
                />
              </a>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => window.dispatchEvent(new Event('open-quote-modal'))}
              className="hidden sm:inline-flex items-center justify-center rounded px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
              style={{
                backgroundColor: '#d63031',
                transition: 'opacity 300ms, background-color 200ms, box-shadow 200ms',
                opacity: ctaReady && ctaVisible ? 1 : 0,
                pointerEvents: ctaReady && ctaVisible ? 'auto' : 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#b91c1c';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(214,48,49,0.35)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#d63031';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Get a Quote
            </button>

            {/* Hamburger */}
            <button
              className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px]"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span
                className="block w-5 h-[2px] bg-white rounded-full"
                style={{
                  transition: 'transform 200ms, opacity 200ms',
                  transform: menuOpen ? 'rotate(45deg) translate(2.5px, 2.5px)' : 'none',
                }}
              />
              <span
                className="block w-5 h-[2px] bg-white rounded-full"
                style={{
                  transition: 'opacity 150ms',
                  opacity: menuOpen ? 0 : 1,
                }}
              />
              <span
                className="block w-5 h-[2px] bg-white rounded-full"
                style={{
                  transition: 'transform 200ms, opacity 200ms',
                  transform: menuOpen ? 'rotate(-45deg) translate(2.5px, -2.5px)' : 'none',
                }}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden"
            style={{ backgroundColor: '#152a47' }}
          >
            <div className="container-max py-4 space-y-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  data-action={item.action}
                  onClick={scrollTo}
                  className="block px-4 py-3 text-white text-[15px] font-medium rounded-lg"
                  style={{ transition: 'background 150ms' }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3">
                <button
                  onClick={() => { setMenuOpen(false); window.dispatchEvent(new Event('open-quote-modal')); }}
                  className="block w-full text-center rounded px-5 py-3 text-sm font-bold uppercase tracking-wider text-white"
                  style={{ backgroundColor: '#d63031' }}
                >
                  Get a Quote
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
