'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

export interface AgenticContextValue {
  /** User's explicit Agentic Mode preference (persists independently of OS reduced-motion). */
  readonly userAgenticPreference: boolean;
  /** OS `prefers-reduced-motion: reduce` state. */
  readonly isReducedMotion: boolean;
  /** Effective runtime animation state (`!isReducedMotion && userAgenticPreference`). */
  readonly isAgenticEnabled: boolean;
  readonly toggleAgenticMode: () => void;
  readonly setAgenticPreference: (enabled: boolean) => void;
}

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const AgenticContext = createContext<AgenticContextValue | null>(null);

function subscribeReducedMotion(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener('change', onStoreChange);
  return () => {
    mq.removeEventListener('change', onStoreChange);
  };
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

export function AgenticProvider({ children }: { children: ReactNode }) {
  const isReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  // User preference is never overwritten when OS reduced-motion toggles on/off.
  const [userAgenticPreference, setUserAgenticPreference] = useState<boolean>(true);
  const isAgenticEnabled = !isReducedMotion && userAgenticPreference;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('agentic-off', !isAgenticEnabled);
    root.classList.toggle('js-agentic', !isReducedMotion);
  }, [isAgenticEnabled, isReducedMotion]);

  const toggleAgenticMode = useCallback(() => {
    if (isReducedMotion) return;
    setUserAgenticPreference((prev) => !prev);
  }, [isReducedMotion]);

  const setAgenticPreference = useCallback(
    (enabled: boolean) => {
      if (isReducedMotion) return;
      setUserAgenticPreference(enabled);
    },
    [isReducedMotion],
  );

  const value = useMemo<AgenticContextValue>(
    () => ({
      userAgenticPreference,
      isReducedMotion,
      isAgenticEnabled,
      toggleAgenticMode,
      setAgenticPreference,
    }),
    [
      userAgenticPreference,
      isReducedMotion,
      isAgenticEnabled,
      toggleAgenticMode,
      setAgenticPreference,
    ],
  );

  return (
    <AgenticContext.Provider value={value}>{children}</AgenticContext.Provider>
  );
}

export function useAgentic(): AgenticContextValue {
  const ctx = useContext(AgenticContext);
  if (!ctx) {
    throw new Error('useAgentic must be used within an AgenticProvider');
  }
  return ctx;
}
