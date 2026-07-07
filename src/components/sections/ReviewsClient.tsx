'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { Review, TrustCard, TrustIcon } from '@/data/reviews';
import type { ReviewsContent } from '@/lib/reviews';

/* ── Trust-card icons (heroicons outline) ── */
const ICONS: Record<TrustIcon, React.ReactNode> = {
  shield: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
  ),
  wrench: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26" />
  ),
  sparkles: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
  ),
  star: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
  ),
  chat: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
  ),
  home: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
  ),
};

/* ── Shared premium card shell (hover lift) ── */
const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.4, 0, 0.2, 1] as const },
  }),
};

const cardBaseStyle: React.CSSProperties = {
  backgroundColor: 'white',
  boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(15,58,95,0.06)',
  border: '1px solid rgba(226,232,240,0.6)',
  transition: 'all 350ms cubic-bezier(0.4,0,0.2,1)',
};

function liftIn(el: HTMLElement) {
  el.style.transform = 'translateY(-4px)';
  el.style.boxShadow = '0 4px 12px rgba(0,0,0,0.06), 0 16px 32px rgba(15,58,95,0.1)';
  el.style.borderColor = 'rgba(30,58,95,0.1)';
}
function liftOut(el: HTMLElement) {
  el.style.transform = 'translateY(0)';
  el.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(15,58,95,0.06)';
  el.style.borderColor = 'rgba(226,232,240,0.6)';
}

/* ── Star row (only used when a review carries a rating) ── */
function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <div className="flex" style={{ gap: 2 }} role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20" fill={i < value ? '#fbbf24' : '#e2e8f0'} aria-hidden="true">
          <path d="M10 1.6l2.47 5.01 5.53.8-4 3.9.94 5.51L10 15.73l-4.94 2.6.94-5.51-4-3.9 5.53-.8L10 1.6z" />
        </svg>
      ))}
    </div>
  );
}

/* ── Reviewer avatar: photo with graceful initials fallback ── */
function Avatar({ author, photoUrl }: { author: string; photoUrl?: string }) {
  const [broken, setBroken] = useState(false);
  const initial = author.trim().charAt(0).toUpperCase() || '?';

  if (photoUrl && !broken) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- third-party avatar of variable host; plain img avoids remotePatterns config
      <img
        src={photoUrl}
        alt={author}
        width={40}
        height={40}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setBroken(true)}
        className="w-10 h-10 rounded-full object-cover shrink-0"
      />
    );
  }
  return (
    <div
      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-sm font-bold text-white"
      style={{ backgroundColor: '#1e3a5f' }}
      aria-hidden="true"
    >
      {initial}
    </div>
  );
}

/* ── Real review card (no Google branding) ── */
function ReviewCardView({ review, index }: { review: Review; index: number }) {
  return (
    <motion.figure
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="relative flex flex-col rounded-2xl px-6 py-6 h-full"
      style={cardBaseStyle}
      onMouseEnter={(e) => liftIn(e.currentTarget)}
      onMouseLeave={(e) => liftOut(e.currentTarget)}
    >
      {typeof review.rating === 'number' && (
        <div className="mb-4">
          <Stars value={review.rating} size={16} />
        </div>
      )}
      <blockquote className="text-[14px] sm:text-[15px] leading-relaxed mb-6 flex-1" style={{ color: '#4a5568' }}>
        &ldquo;{review.text}&rdquo;
      </blockquote>
      <figcaption className="flex items-center gap-3 mt-auto pt-4" style={{ borderTop: '1px solid rgba(226,232,240,0.7)' }}>
        <Avatar author={review.author} photoUrl={review.photoUrl} />
        <div className="min-w-0">
          <p className="text-sm font-bold truncate" style={{ color: '#1e3a5f' }}>{review.author}</p>
          {review.relativeTime && (
            <p className="text-xs" style={{ color: '#94a3b8' }}>{review.relativeTime}</p>
          )}
        </div>
      </figcaption>
    </motion.figure>
  );
}

/* ── Trust / value card (temporary — matches review card styling) ── */
function TrustCardView({ card, index }: { card: TrustCard; index: number }) {
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="relative flex flex-col rounded-2xl px-6 py-7 h-full"
      style={cardBaseStyle}
      onMouseEnter={(e) => liftIn(e.currentTarget)}
      onMouseLeave={(e) => liftOut(e.currentTarget)}
    >
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
        style={{ backgroundColor: 'rgba(30,58,95,0.07)', color: '#1e3a5f' }}
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          {ICONS[card.icon]}
        </svg>
      </div>
      <h3 className="text-base font-bold mb-2 leading-snug" style={{ color: '#1e3a5f' }}>
        {card.title}
      </h3>
      <p className="text-[14px] sm:text-[15px] leading-relaxed" style={{ color: '#4a5568' }}>
        {card.text}
      </p>
    </motion.div>
  );
}

/* ── Section heading ── */
function Heading() {
  return (
    <div className="text-center mb-12 sm:mb-14">
      <p
        className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] mb-3"
        style={{ color: '#d63031' }}
      >
        What Customers Are Saying
      </p>
      <h2
        className="text-3xl sm:text-4xl font-bold mb-4"
        style={{ fontFamily: 'var(--font-merriweather), Georgia, serif', color: '#0f1a2f' }}
      >
        Trusted by California Homeowners
      </h2>
      <p className="text-sm sm:text-base leading-relaxed max-w-2xl mx-auto" style={{ color: '#6b7280' }}>
        For over 15 years, our family-owned, veteran-led team has earned that
        trust with premium craftsmanship and personal service on every project.
      </p>
    </div>
  );
}

/* ── Main presentation ── */
export default function ReviewsClient({ content }: { content: ReviewsContent }) {
  return (
    <section id="reviews" className="py-20 sm:py-24 lg:py-28" style={{ backgroundColor: '#ffffff' }}>
      <div className="container-max">
        <Heading />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {content.mode === 'reviews'
            ? content.reviews.map((review, i) => (
                <ReviewCardView
                  key={review.publishTime ?? `${review.author}-${i}`}
                  review={review}
                  index={i}
                />
              ))
            : content.cards.map((card, i) => (
                <TrustCardView key={card.title} card={card} index={i} />
              ))}
        </div>
      </div>
    </section>
  );
}
