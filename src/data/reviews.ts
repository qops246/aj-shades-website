/**
 * Customer Reviews — data + types.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * TEMPORARY DIRECTION (read before editing)
 * ─────────────────────────────────────────────────────────────────────────────
 * AJ Shades does not yet have a Google Business Profile, so this section does
 * NOT currently show star ratings, a Google summary, or Google branding.
 *
 * There are also no verifiable, publicly available Facebook reviews we can quote
 * (the page's reviews are not accessible without login). Per direction, we do
 * NOT fabricate testimonials. Until real reviews exist, the section renders the
 * premium TRUST_CARDS below (value propositions, not quotes attributed to
 * people) so the layout still feels complete.
 *
 * ▶ BEFORE FINAL PRODUCTION: replace the temporary trust cards with REAL,
 *   verifiable, client-approved testimonials — sourced from the public Facebook
 *   page (https://www.facebook.com/people/AJ-Shades/61586441002548/), the Google
 *   Business Profile once live, or direct client sign-off. Add them to
 *   `REAL_REVIEWS`; once it has enough entries (see MIN_REVIEWS in
 *   `src/lib/reviews.ts`) the section automatically switches from trust cards to
 *   review cards — no component changes needed.
 *
 * ▶ FUTURE GOOGLE SWAP: `src/lib/reviews.ts` already contains a dormant Google
 *   Places (New) fetch. Set GOOGLE_PLACES_API_KEY + GOOGLE_PLACE_ID and it takes
 *   over automatically, mapping into the same `Review` shape used here.
 */

/**
 * A single customer review — the shape live Google/Facebook reviews or
 * hand-entered client-approved testimonials are normalized into.
 */
export interface Review {
  /** Reviewer display name, e.g. "Sarah M." */
  author: string;
  /** Whole-number star rating, 1–5 (optional — not all sources provide one). */
  rating?: number;
  /** The review body text. */
  text: string;
  /** Human-friendly relative time, e.g. "3 weeks ago" (optional). */
  relativeTime?: string;
  /** ISO publish timestamp, used as a stable key / <time> value (optional). */
  publishTime?: string;
  /** Reviewer profile photo URL (optional). */
  photoUrl?: string;
  /** Link to the original review / reviewer profile (optional). */
  sourceUrl?: string;
  /** Where the review came from — for attribution/labeling (optional). */
  source?: 'facebook' | 'google' | 'client';
}

/** Icon keys available to trust cards (mapped to SVGs in ReviewsClient). */
export type TrustIcon =
  | 'shield'
  | 'wrench'
  | 'sparkles'
  | 'star'
  | 'chat'
  | 'home';

/**
 * A premium value/trust card used to fill the section while there are not yet
 * enough real reviews. These are brand value statements — NOT quotes attributed
 * to customers — so nothing here misrepresents a person's words.
 */
export interface TrustCard {
  icon: TrustIcon;
  title: string;
  text: string;
}

/**
 * Verified, client-approved reviews. INTENTIONALLY EMPTY for now.
 *
 * Do not add unverified or invented content here. Populate only with real
 * testimonials approved by the client (Facebook, Google, or direct sign-off).
 */
export const REAL_REVIEWS: Review[] = [];

/**
 * TEMPORARY premium trust/value cards. Replace with real testimonials before
 * final production (see file header). Copy is consistent with existing site
 * claims (veteran-owned, family-operated, 15+ years) — no new facts invented.
 */
export const TRUST_CARDS: TrustCard[] = [
  {
    icon: 'shield',
    title: 'Veteran-Owned & Family Operated',
    text: 'Proudly veteran-owned and family-run — we bring discipline, integrity, and a personal commitment to every project we take on.',
  },
  {
    icon: 'wrench',
    title: 'Professional Installation',
    text: 'Every system is installed by our experienced team with precision, proper permitting, and meticulous attention to detail.',
  },
  {
    icon: 'sparkles',
    title: 'Custom Shade Solutions',
    text: 'From motorized screens to patio covers and awnings, each solution is tailored to your space, your style, and the way you live.',
  },
  {
    icon: 'star',
    title: 'Quality Craftsmanship',
    text: 'We use premium materials and proven techniques, built to withstand California conditions and look great for years to come.',
  },
  {
    icon: 'chat',
    title: 'Personalized Customer Service',
    text: 'We listen first, walk you through your options without pressure, and stand behind our work from consultation to completion.',
  },
  {
    icon: 'home',
    title: 'Built Around Your Home',
    text: 'Designs that complement your architecture and enhance your outdoor living — made to fit your home, not the other way around.',
  },
];

/**
 * Public Facebook page — kept for future reference (potential review source and
 * social link). Not currently rendered as a CTA.
 */
export const FACEBOOK_URL =
  'https://www.facebook.com/people/AJ-Shades/61586441002548/';
