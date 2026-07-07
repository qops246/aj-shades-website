import React from 'react';
import { getReviews } from '@/lib/reviews';
import ReviewsClient from './ReviewsClient';

/**
 * Customer Reviews section (Server Component).
 *
 * Resolves the content server-side (live Google reviews when configured →
 * curated reviews → premium trust cards) and hands it to the client
 * presentation component. Keeps any API key off the client bundle.
 */
export default async function Reviews() {
  const content = await getReviews();

  return <ReviewsClient content={content} />;
}
