/**
 * Server-side reviews source.
 *
 * Resolves what the Customer Reviews section should render, in priority order:
 *   1. Live Google Places (New) reviews — DORMANT until env vars are set.
 *   2. Hand-curated, client-approved reviews in `REAL_REVIEWS`.
 *   3. Premium trust/value cards (fallback — never fabricated testimonials).
 *
 * This module is only imported by a Server Component, so any API key stays
 * strictly server-side. It always resolves — never throws.
 *
 * ── To go live with Google later (minimal change) ──
 * Set these server-only env vars and step 1 takes over automatically:
 *   GOOGLE_PLACES_API_KEY  — key with "Places API (New)" enabled + billing on
 *   GOOGLE_PLACE_ID        — the AJ Shades Google Business Profile Place ID
 */

import {
  REAL_REVIEWS,
  TRUST_CARDS,
  type Review,
  type TrustCard,
} from '@/data/reviews';

/** Minimum real reviews required before we show reviews instead of trust cards. */
const MIN_REVIEWS = 3;

/** How many reviews to display at most. */
const MAX_REVIEWS = 6;

/** Revalidate cached live data once per day (ISR). */
const REVALIDATE_SECONDS = 60 * 60 * 24;

/** What the section renders — a discriminated union so the UI swap is trivial. */
export type ReviewsContent =
  | { mode: 'reviews'; reviews: Review[] }
  | { mode: 'trust'; cards: TrustCard[] };

/** Minimal shape of the Places API (New) response we consume. */
interface PlacesResponse {
  reviews?: Array<{
    rating?: number;
    text?: { text?: string };
    originalText?: { text?: string };
    relativePublishTimeDescription?: string;
    publishTime?: string;
    authorAttribution?: {
      displayName?: string;
      uri?: string;
      photoUri?: string;
    };
  }>;
}

/** Map a raw Places API review into our normalized shape. */
function normalize(raw: NonNullable<PlacesResponse['reviews']>[number]): Review | null {
  const text = raw.text?.text ?? raw.originalText?.text ?? '';
  const author = raw.authorAttribution?.displayName ?? '';
  if (!text.trim() || !author.trim()) return null;
  return {
    author,
    rating: raw.rating,
    text: text.trim(),
    relativeTime: raw.relativePublishTimeDescription,
    publishTime: raw.publishTime,
    photoUrl: raw.authorAttribution?.photoUri,
    sourceUrl: raw.authorAttribution?.uri,
    source: 'google',
  };
}

/**
 * DORMANT: fetch live Google reviews. Returns null when env vars are absent or
 * the request fails, so callers fall through to the next source.
 */
async function fetchGoogleReviews(): Promise<Review[] | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!apiKey || !placeId) return null;

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'reviews',
        },
        next: { revalidate: REVALIDATE_SECONDS },
      },
    );
    if (!res.ok) {
      console.warn(`[reviews] Google Places API returned ${res.status}; falling back.`);
      return null;
    }
    const data = (await res.json()) as PlacesResponse;
    const reviews = (data.reviews ?? [])
      .map(normalize)
      .filter((r): r is Review => r !== null);
    return reviews.length ? reviews : null;
  } catch (err) {
    console.warn('[reviews] Failed to fetch Google reviews; falling back.', err);
    return null;
  }
}

/**
 * Resolve the content for the Customer Reviews section.
 * Always resolves so the section can render unconditionally.
 */
export async function getReviews(): Promise<ReviewsContent> {
  // 1. Live Google reviews (dormant until env is configured).
  const live = await fetchGoogleReviews();
  if (live && live.length >= MIN_REVIEWS) {
    return { mode: 'reviews', reviews: live.slice(0, MAX_REVIEWS) };
  }

  // 2. Hand-curated, client-approved reviews.
  if (REAL_REVIEWS.length >= MIN_REVIEWS) {
    return { mode: 'reviews', reviews: REAL_REVIEWS.slice(0, MAX_REVIEWS) };
  }

  // 3. Fallback: premium trust/value cards (no fabricated testimonials).
  return { mode: 'trust', cards: TRUST_CARDS };
}
