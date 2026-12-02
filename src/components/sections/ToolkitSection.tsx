import { MarqueeStrip } from '@/components/ui/MarqueeStrip';
import { TOOLKIT_CARDS, TOOLKIT_CONTENT } from '@/data/portfolio';

export function ToolkitSection() {
  return (
    <section className="section" id="stack" aria-labelledby="stack-heading">
      <div className="container">
        <div
          className="section-header"
          data-wireframe=""
          data-wf-label="TOOLKIT_HDR"
        >
          <div>
            <span className="section-tag">{TOOLKIT_CONTENT.tag}</span>
            <h2 id="stack-heading" className="stacked-title">
              {TOOLKIT_CONTENT.titleLine1}
              <span className="accent">{TOOLKIT_CONTENT.titleLine2}</span>
            </h2>
          </div>
          <p className="section-sub">{TOOLKIT_CONTENT.subtext}</p>
        </div>

        <div className="bento-grid">
          {TOOLKIT_CARDS.map((card) => (
            <article
              key={card.wfLabel}
              className="card bento-card"
              data-wireframe=""
              data-wf-label={card.wfLabel}
            >
              <div className="card-meta">{card.meta}</div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <ul className="tech-pills">
                {card.techPills.map((pill) => (
                  <li key={pill}>{pill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <MarqueeStrip className="marquee-bottom" ariaHidden />
    </section>
  );
}
