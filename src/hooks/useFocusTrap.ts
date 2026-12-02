'use client';

import { useEffect, useRef, type RefObject } from 'react';

export interface UseFocusTrapOptions {
  readonly isOpen: boolean;
  readonly containerRef: RefObject<HTMLElement | null>;
  readonly initialFocusRef?: RefObject<HTMLElement | null>;
  readonly onClose: () => void;
  readonly backgroundSelectors?: readonly string[];
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const DEFAULT_BG_SELECTORS = ['header', 'main'] as const;

/**
 * Traps Tab/Shift+Tab focus inside an open modal, handles Escape close,
 * locks body scroll, marks background regions inert + aria-hidden,
 * and restores prior focus on close or unmount.
 */
export function useFocusTrap({
  isOpen,
  containerRef,
  initialFocusRef,
  onClose,
  backgroundSelectors = DEFAULT_BG_SELECTORS,
}: UseFocusTrapOptions): void {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const selectorsKey = backgroundSelectors.join(',');

  useEffect(() => {
    if (!isOpen) return;

    const container = containerRef.current;
    if (!container) return;

    const prevFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const prevOverflow = document.body.style.overflow;

    const bgRegions = selectorsKey
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .flatMap((selector) => Array.from(document.querySelectorAll(selector)))
      .filter((el): el is HTMLElement => el instanceof HTMLElement && !container.contains(el));

    const setBackgroundInert = (isInert: boolean) => {
      bgRegions.forEach((el) => {
        if ('inert' in el) el.inert = isInert;
        if (isInert) {
          el.setAttribute('aria-hidden', 'true');
        } else {
          el.removeAttribute('aria-hidden');
        }
      });
    };

    const getFocusable = (): HTMLElement[] =>
      Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));

    document.body.style.overflow = 'hidden';
    setBackgroundInert(true);

    const initialTarget = initialFocusRef?.current ?? getFocusable()[0];
    if (initialTarget && typeof initialTarget.focus === 'function') {
      initialTarget.focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
        return;
      }

      if (e.key === 'Tab') {
        const focusable = getFocusable();
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      setBackgroundInert(false);
      if (prevFocus && typeof prevFocus.focus === 'function') {
        prevFocus.focus();
      }
    };
  }, [isOpen, containerRef, initialFocusRef, selectorsKey]);
}
