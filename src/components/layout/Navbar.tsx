'use client';

import { useEffect, useRef, useState } from 'react';
import { useAgentic } from '@/context/AgenticContext';
import { NAV_LINKS } from '@/data/portfolio';

export function Navbar() {
  const { isAgenticEnabled, isReducedMotion, toggleAgenticMode } = useAgentic();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isDrawerOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsDrawerOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    const handleDocumentClick = (e: MouseEvent) => {
      const target = e.target;
      if (!(target instanceof Node)) return;
      if (
        drawerRef.current &&
        menuBtnRef.current &&
        !drawerRef.current.contains(target) &&
        !menuBtnRef.current.contains(target)
      ) {
        setIsDrawerOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleDocumentClick);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleDocumentClick);
    };
  }, [isDrawerOpen]);

  return (
    <header className="nav-wrap">
      <div className="nav-pill">
        <a
          href="#top"
          className="pill-brand"
          aria-label="Rana Pratap Singh Home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({
              top: 0,
              behavior: isReducedMotion ? 'auto' : 'smooth',
            });
          }}
        >
          <span className="pulse-dot" aria-hidden="true" />
          <span>RPS</span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="pill-actions">
          <button
            type="button"
            id="agentic-toggle"
            className="agentic-toggle"
            aria-pressed={isAgenticEnabled}
            aria-disabled={isReducedMotion || undefined}
            title="Toggle Agentic Wireframe Engine"
            onClick={toggleAgenticMode}
          >
            <span className="toggle-dot" aria-hidden="true" />
            <span>
              AGENTIC MODE: <strong>{isAgenticEnabled ? 'ON' : 'OFF'}</strong>
            </span>
          </button>
          <a href="#contact" className="pill-cta">
            Hire Me
          </a>
          <button
            type="button"
            id="mobile-menu-btn"
            ref={menuBtnRef}
            className="mobile-menu-btn"
            aria-label={
              isDrawerOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={isDrawerOpen}
            aria-controls="mobile-drawer"
            onClick={() => setIsDrawerOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        id="mobile-drawer"
        ref={drawerRef}
        className="mobile-drawer"
        hidden={!isDrawerOpen}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="drawer-link"
            onClick={() => setIsDrawerOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </header>
  );
}
