'use client';

import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import type { ProjectItem } from '@/types/portfolio';

export interface ProjectModalProps {
  readonly project: ProjectItem | null;
  readonly onClose: () => void;
  readonly showPendingRepo?: boolean;
}

export default function ProjectModal({
  project,
  onClose,
  showPendingRepo = false,
}: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = project !== null;

  useFocusTrap({
    isOpen,
    containerRef: modalRef,
    initialFocusRef: closeBtnRef,
    onClose,
  });

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      id="project-modal"
      ref={modalRef}
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      hidden={!isOpen}
      onClick={(e) => {
        if (e.target === modalRef.current) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <span id="modal-category" className="category-tag">
              {project?.category ?? ''}
            </span>
            <h3 id="modal-title" className="modal-title">
              {project?.title ?? ''}
            </h3>
          </div>
          <button
            type="button"
            id="modal-close"
            ref={closeBtnRef}
            className="modal-close"
            aria-label="Close project details"
            onClick={onClose}
          >
            &times;
          </button>
        </div>
        <div className="modal-body">
          <p id="modal-summary" className="modal-summary">
            {project?.summary ?? ''}
          </p>
          <div className="modal-metrics" id="modal-metrics">
            {project?.metrics.map(([value, label]) => (
              <div key={`${value}-${label}`} className="modal-metric-box">
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <div className="modal-section">
            <h4>Architecture &amp; Key Modules</h4>
            <ul id="modal-highlights" className="modal-highlights">
              {project?.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="modal-section">
            <h4>Core Stack</h4>
            <ul id="modal-stack" className="tech-pills">
              {project?.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
          {(project?.liveUrl ||
            project?.repoUrl ||
            (project && showPendingRepo)) && (
            <div className="modal-actions">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Live Deployment &#8599;
                </a>
              )}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  View Source on GitHub &#8599;
                </a>
              ) : (
                showPendingRepo && (
                  <button
                    type="button"
                    className="btn btn-secondary project-modal-btn-pending"
                    aria-disabled="true"
                    title="GitHub repository link pending"
                  >
                    GitHub Repo &#8599;
                  </button>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
