'use client';

import type { MouseEvent } from 'react';
import { useAgentic } from '@/context/AgenticContext';

export function BackToTopLink() {
  const { isReducedMotion } = useAgentic();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: isReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <a href="#top" className="back-top" onClick={handleClick}>
      Back to top &uarr;
    </a>
  );
}
