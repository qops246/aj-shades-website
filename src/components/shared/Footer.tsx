import React from 'react';
import Image from 'next/image';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact' },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#0f1a2f' }}>
      <div className="container-max py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand — single horizontal logo */}
          <div>
            <div className="mb-5">
              <Image
                src="/assets/logos/LOGOS_logo_horizontal.png"
                alt="AJ Shades — Designed for the Way You Live Outside"
                width={780}
                height={289}
                className="h-11 sm:h-[52px] w-auto"
              />
            </div>
            <p className="text-xs leading-relaxed mb-3" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Premium shade and outdoor living solutions — proudly veteran-owned and family-operated in California.
            </p>
            <span
              className="inline-block text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded"
              style={{ backgroundColor: 'rgba(214,48,49,0.15)', color: '#f87171' }}
            >
              Family Operated &bull; 15+ Years
            </span>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm hover:text-white"
                    style={{ color: 'rgba(255,255,255,0.6)', transition: 'color 150ms' }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Serving */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Serving California</h4>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Proudly serving homeowners across California with premium shade and awning solutions.
            </p>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Contact Us</h4>
            <ul className="space-y-2.5 text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
              <li>
                <a
                  href="tel:+19092822994"
                  className="hover:text-white"
                  style={{ transition: 'color 150ms' }}
                >
                  (909) 282-2994
                </a>
              </li>
              <li>
                <a
                  href="mailto:customerservice@ajconstructionsolutions.com"
                  className="hover:text-white"
                  style={{ transition: 'color 150ms' }}
                >
                  customerservice@ajconstructionsolutions.com
                </a>
              </li>
              <li>California</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="container-max py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
            &copy; {new Date().getFullYear()} AJ Shades. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
            License # 951583
          </p>
        </div>
      </div>
    </footer>
  );
}
