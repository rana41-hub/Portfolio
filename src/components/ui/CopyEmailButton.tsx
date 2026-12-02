'use client';

import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_META } from '@/data/portfolio';

type CopyStatus = 'idle' | 'copied' | 'fallback';

export function CopyEmailButton() {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const email = PORTFOLIO_META.email;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.style.cssText = 'position:absolute;left:-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setStatus('copied');
    } catch {
      setStatus('fallback');
    }

    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setStatus('idle');
    }, 2400);
  };

  const label =
    status === 'copied'
      ? 'Copied to Clipboard!'
      : status === 'fallback'
        ? `Email: ${email}`
        : `Copy Email \u2022 ${email}`;

  return (
    <button
      type="button"
      id="copy-email-btn"
      className="btn btn-pill-crimson"
      data-email={email}
      onClick={handleCopy}
    >
      <span id="copy-email-label" aria-live="polite">{label}</span>
    </button>
  );
}
