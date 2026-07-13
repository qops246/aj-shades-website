'use client';

import React, { useEffect, useRef } from 'react';
import Script from 'next/script';

/**
 * Housecall Pro Lead Capture embed.
 *
 * Official integration: the `<iframe id="hcp-lead-iframe">` renders the lead
 * form, and the Housecall Pro script (loaded once via next/script with a stable
 * id) auto-resizes that iframe by listening for its `hcp:lead-capture-size`
 * postMessage. The form's headline ("Get a Free Quote"), description, fields,
 * consent copy, reCAPTCHA and submit button all live inside the cross-origin
 * iframe — we do not read, modify, or intercept anything inside it.
 *
 * The script is mounted together with this component (only while the quote
 * modal is open) so it can't inject a stray widget at page load, and next/script
 * guarantees it is injected only once across open/close/reopen.
 *
 * A min-height keeps every field, consent line, reCAPTCHA and the submit button
 * usable even before the resize message arrives; the modal body scrolls if the
 * form is taller than the viewport.
 *
 * Production safeguard: a minimal listener (below) mirrors the official script's
 * resize so the iframe still sizes correctly if the official script fails to
 * resize consistently after a modal reopen or on certain browsers. It ONLY reads
 * the official public `hcp:lead-capture-size` message and ONLY sets the height of
 * `#hcp-lead-iframe`. It does not intercept submissions, touch any endpoint, add
 * analytics, or do anything beyond sizing.
 */

const HCP_ORG = 'AJ-Shades';
const HCP_TOKEN = 'dcc6009acdf7432b8a5c8a79d3b8e609';
const HCP_SCRIPT_SRC = `https://online-booking.housecallpro.com/script.js?token=${HCP_TOKEN}&orgName=${HCP_ORG}`;
const HCP_IFRAME_SRC = `https://book.housecallpro.com/lead-form/${HCP_ORG}/${HCP_TOKEN}`;

export default function HousecallProLeadForm() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    function handleResizeMessage(event: MessageEvent) {
      // Only the official public sizing message — nothing else.
      const data = event.data;
      if (!data || data.type !== 'hcp:lead-capture-size') return;
      // Only the official Housecall Pro origin (guard against non-URL origins).
      let hostname: string;
      try {
        hostname = new URL(event.origin).hostname;
      } catch {
        return;
      }
      if (!/(^|\.)housecallpro\.com$/.test(hostname)) return;
      const iframe = iframeRef.current;
      if (!iframe) return;
      // Sole action: set the iframe height (mirrors the official script).
      iframe.style.height =
        typeof data.value === 'number' ? `${data.value}px` : String(data.value);
    }

    window.addEventListener('message', handleResizeMessage);
    return () => window.removeEventListener('message', handleResizeMessage);
  }, []);

  return (
    <>
      <iframe
        ref={iframeRef}
        id="hcp-lead-iframe"
        title="Get a Free Quote — AJ Shades"
        src={HCP_IFRAME_SRC}
        style={{ border: 0, width: '100%', minHeight: 640, display: 'block' }}
      />
      <Script
        id="hcp-lead-capture-script"
        src={HCP_SCRIPT_SRC}
        strategy="afterInteractive"
      />
    </>
  );
}
