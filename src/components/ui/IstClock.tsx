'use client';

import { useEffect, useState } from 'react';
import { PORTFOLIO_META } from '@/data/portfolio';

export function IstClock() {
  const [timeText, setTimeText] = useState<string>('--:--:-- IST');

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: PORTFOLIO_META.timeZone || 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    let intervalId: ReturnType<typeof setInterval> | null = null;

    const updateClock = () => {
      setTimeText(`${fmt.format(new Date())} IST`);
    };

    const startClock = () => {
      updateClock();
      if (intervalId === null && !document.hidden) {
        intervalId = setInterval(updateClock, 1000);
      }
    };

    const stopClock = () => {
      if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopClock();
      } else {
        startClock();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    startClock();

    return () => {
      stopClock();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return <strong id="ist-clock">{timeText}</strong>;
}
