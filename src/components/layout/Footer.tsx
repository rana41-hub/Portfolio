import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { IstClock } from '@/components/ui/IstClock';
import { FOOTER_CONTENT, SOCIAL_LINKS } from '@/data/portfolio';

export function Footer() {
  return (
    <footer
      className="footer-section"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="container footer-frame">
        <div className="footer-cta-grid">
          <div
            className="footer-left"
            data-wireframe=""
            data-wf-label="FOOTER_CTA"
          >
            <span className="section-tag">{FOOTER_CONTENT.tag}</span>
            <h2 id="contact-heading" className="footer-title">
              {FOOTER_CONTENT.titleLines[0]}
              <span>{FOOTER_CONTENT.titleLines[1]}</span>
              <span className="accent">{FOOTER_CONTENT.titleLines[2]}</span>
            </h2>
            <p className="footer-desc">{FOOTER_CONTENT.description}</p>
            <div className="footer-actions">
              <CopyEmailButton />
              <div className="social-links">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    {social.label} &#8599;
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div
            className="vortex-wrap"
            data-wireframe=""
            data-wf-label="VORTEX_ZONE"
          >
            <div id="swarm-dock" className="swarm-dock" aria-hidden="true">
              <div className="swarm-ring" />
              <div className="swarm-core">RPS</div>
            </div>
            <div className="swarm-caption">{FOOTER_CONTENT.vortexCaption}</div>
          </div>
        </div>

        <div className="signature-watermark" aria-hidden="true">
          <svg viewBox="0 0 1200 128" preserveAspectRatio="xMidYMid meet">
            <text
              x="50%"
              y="102"
              textAnchor="middle"
              fontFamily="var(--font-display)"
              fontWeight="700"
              fontSize="108"
              letterSpacing="-3"
              fill="none"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1.5"
            >
              {FOOTER_CONTENT.signatureText}
            </text>
          </svg>
        </div>

        <div className="footer-bottom">
          <span>
            {FOOTER_CONTENT.locationLabel} &bull; <IstClock />
          </span>
          <a href="#top" className="back-top">
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
