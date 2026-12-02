'use client';

import dynamic from 'next/dynamic';
import { useCallback, useState } from 'react';
import {
  PROJECTS,
  SHIPPED_PROJECT_ROWS,
  SHIPPED_SECTION_HEADER,
} from '@/data/projects';
import type { ProjectKey } from '@/types/portfolio';

const DynamicProjectModal = dynamic(() => import('../ui/ProjectModal'), {
  ssr: false,
});

export function ShippedWorkSection() {
  const [activeProjectKey, setActiveProjectKey] = useState<ProjectKey | null>(
    null,
  );

  const closeModal = useCallback(() => {
    setActiveProjectKey(null);
  }, []);

  const activeProject =
    activeProjectKey !== null ? PROJECTS[activeProjectKey] : null;

  return (
    <section className="section" id="work" aria-labelledby="work-heading">
      <div className="container">
        <div
          className="section-header"
          data-wireframe=""
          data-wf-label="SHIPPED_HDR"
        >
          <div>
            <span className="section-tag">{SHIPPED_SECTION_HEADER.tag}</span>
            <h2 id="work-heading" className="stacked-title">
              {SHIPPED_SECTION_HEADER.titleLine1}
              <span className="accent">
                {SHIPPED_SECTION_HEADER.titleLine2}
              </span>
            </h2>
          </div>
          <p className="section-sub">{SHIPPED_SECTION_HEADER.subtext}</p>
        </div>

        <div className="shipped-rows">
          {SHIPPED_PROJECT_ROWS.map((row) => (
            <article
              key={row.key}
              className="shipped-row"
              data-wireframe=""
              data-wf-label={row.wfLabel}
              data-project={row.key}
              tabIndex={0}
              role="button"
              aria-label={row.ariaLabel}
              onClick={() => setActiveProjectKey(row.key)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveProjectKey(row.key);
                }
              }}
            >
              <div className="row-main">
                <div className="row-kicker">{row.kicker}</div>
                <h3 className="row-title">{row.title}</h3>
                <p className="row-desc">{row.description}</p>
                <ul className="tech-pills">
                  {row.techPills.map((pill) => (
                    <li key={pill}>{pill}</li>
                  ))}
                </ul>
                {(row.liveUrl || row.repoUrl) && (
                  <div className="project-row-links">
                    {row.liveUrl && (
                      <a
                        href={row.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-pill project-link-live"
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => e.stopPropagation()}
                      >
                        Live Deployment &#8599;
                      </a>
                    )}
                    {row.repoUrl && (
                      <a
                        href={row.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-pill"
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => e.stopPropagation()}
                      >
                        GitHub Repo &#8599;
                      </a>
                    )}
                  </div>
                )}
              </div>
              <div className="row-stat">
                <strong className="stat-num">{row.statValue}</strong>
                <span className="stat-lbl">{row.statLabel}</span>
                <span className="stat-year">{row.year}</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <DynamicProjectModal project={activeProject} onClose={closeModal} />
    </section>
  );
}
