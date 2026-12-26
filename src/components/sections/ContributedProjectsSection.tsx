'use client';

import dynamic from 'next/dynamic';
import { useCallback, useState } from 'react';
import {
  CONTRIBUTED_PROJECT_ROWS,
  CONTRIBUTED_PROJECTS,
  CONTRIBUTIONS_SECTION_HEADER,
} from '@/data/contributions';
import type { ContributedProjectKey } from '@/types/portfolio';

const DynamicProjectModal = dynamic(() => import('../ui/ProjectModal'), {
  ssr: false,
});

export function ContributedProjectsSection() {
  const [activeKey, setActiveKey] = useState<ContributedProjectKey | null>(
    null,
  );

  const closeModal = useCallback(() => {
    setActiveKey(null);
  }, []);

  const activeProject =
    activeKey !== null ? CONTRIBUTED_PROJECTS[activeKey] : null;

  return (
    <section
      className="section"
      id="contributions"
      aria-labelledby="contributions-heading"
    >
      <div className="container">
        <div
          className="section-header"
          data-wireframe=""
          data-wf-label="CONTRIB_HDR"
        >
          <div>
            <span className="section-tag">
              {CONTRIBUTIONS_SECTION_HEADER.tag}
            </span>
            <h2 id="contributions-heading" className="stacked-title">
              {CONTRIBUTIONS_SECTION_HEADER.titleLine1}
              <span className="accent">
                {CONTRIBUTIONS_SECTION_HEADER.titleLine2}
              </span>
            </h2>
          </div>
          <p className="section-sub">{CONTRIBUTIONS_SECTION_HEADER.subtext}</p>
        </div>

        <div className="shipped-rows">
          {CONTRIBUTED_PROJECT_ROWS.map((row) => (
            <article
              key={row.key}
              className="shipped-row"
              data-wireframe=""
              data-wf-label={row.wfLabel}
              data-project={row.key}
              tabIndex={0}
              role="button"
              aria-label={row.ariaLabel}
              onClick={() => setActiveKey(row.key)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveKey(row.key);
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
                  {row.repoUrl ? (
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
                  ) : (
                    <button
                      type="button"
                      className="project-link-pill project-link-pending"
                      aria-disabled="true"
                      aria-label={`GitHub repository link pending for ${row.title}`}
                      title="GitHub repository link pending"
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.stopPropagation();
                        }
                      }}
                    >
                      GitHub Repo &#8599;
                    </button>
                  )}
                </div>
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

      <DynamicProjectModal
        project={activeProject}
        onClose={closeModal}
        showPendingRepo
      />
    </section>
  );
}
