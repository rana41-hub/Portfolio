import {
  TESTIMONIALS,
  TESTIMONIALS_SECTION_HEADER,
} from '@/data/testimonials';

export function TestimonialsSection() {
  return (
    <section
      className="section"
      id="testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <div
          className="section-header"
          data-wireframe=""
          data-wf-label="TESTIM_HDR"
        >
          <div>
            <span className="section-tag">
              {TESTIMONIALS_SECTION_HEADER.tag}
            </span>
            <h2 id="testimonials-heading" className="stacked-title">
              {TESTIMONIALS_SECTION_HEADER.titleLine1}
              <span className="accent">
                {TESTIMONIALS_SECTION_HEADER.titleLine2}
              </span>
            </h2>
          </div>
          <p className="section-sub">{TESTIMONIALS_SECTION_HEADER.subtext}</p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.wfLabel}
              className="card testimonial-card"
              data-wireframe=""
              data-wf-label={item.wfLabel}
            >
              <div className="testimonial-head">
                <span className="card-meta">{item.indexTag}</span>
                <span className="testimonial-glyph" aria-hidden="true">
                  &#8220;
                </span>
              </div>

              <blockquote className="testimonial-quote">
                {item.quote}
              </blockquote>

              <div className="testimonial-meta-row">
                <span className="testimonial-badge">{item.badge}</span>
              </div>

              <footer className="testimonial-author">
                <div className="testimonial-monogram" aria-hidden="true">
                  {item.monogram}
                </div>
                <div className="testimonial-author-info">
                  <strong className="testimonial-name">{item.author}</strong>
                  <span className="testimonial-role">{item.role}</span>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
