import { Fragment } from 'react';
import { MARQUEE_ITEMS } from '@/data/portfolio';

export interface MarqueeStripProps {
  readonly className?: string;
  readonly ariaLabel?: string;
  readonly ariaHidden?: boolean;
}

function MarqueeGroup({ hidden }: { readonly hidden?: boolean }) {
  return (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {MARQUEE_ITEMS.map((item) => (
        <Fragment key={item}>
          <span>{item}</span>
          <span className="dot">&bull;</span>
        </Fragment>
      ))}
    </div>
  );
}

export function MarqueeStrip({
  className,
  ariaLabel,
  ariaHidden,
}: MarqueeStripProps) {
  const wrapClass = className ? `marquee-wrap ${className}` : 'marquee-wrap';

  return (
    <div
      className={wrapClass}
      aria-label={ariaHidden ? undefined : ariaLabel}
      aria-hidden={ariaHidden || undefined}
    >
      <div className="marquee-track">
        <MarqueeGroup />
        <MarqueeGroup hidden={!ariaHidden} />
      </div>
    </div>
  );
}
