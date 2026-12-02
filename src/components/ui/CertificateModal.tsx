'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import type { CertificateItem } from '@/types/portfolio';

export interface CertificateModalProps {
  readonly certificate: CertificateItem | null;
  readonly onClose: () => void;
}

export default function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = certificate !== null;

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
      id="certificate-modal"
      ref={modalRef}
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      hidden={!isOpen}
      onClick={(e) => {
        if (e.target === modalRef.current) onClose();
      }}
    >
      <div className="modal-panel cert-modal-panel">
        <div className="modal-header">
          <div>
            <span id="cert-modal-category" className="category-tag">
              {certificate?.category ?? ''}
            </span>
            <h3 id="cert-modal-title" className="modal-title">
              {certificate?.title ?? ''}
            </h3>
          </div>
          <button
            type="button"
            id="cert-modal-close"
            ref={closeBtnRef}
            className="modal-close"
            aria-label="Close certificate preview"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <div className="modal-body">
          {certificate && (
            <>
              <div
                className={
                  certificate.isBadge
                    ? 'cert-modal-preview is-badge'
                    : 'cert-modal-preview'
                }
              >
                <div className="cert-modal-image-wrap">
                  <Image
                    src={certificate.imagePath}
                    alt={`${certificate.title} — ${certificate.issuer}`}
                    fill
                    sizes="(max-width: 768px) 92vw, 760px"
                    style={{ objectFit: 'contain' }}
                    priority
                  />
                </div>
              </div>

              <div className="cert-modal-details">
                <div className="modal-metric-box">
                  <strong>{certificate.issuer}</strong>
                  <span>Issuer</span>
                </div>
                <div className="modal-metric-box">
                  <strong>{certificate.date}</strong>
                  <span>Issued</span>
                </div>
                {certificate.credentialId && (
                  <div className="modal-metric-box cert-id-box">
                    <strong className="cert-id-value">
                      {certificate.credentialId}
                    </strong>
                    <span>Credential ID</span>
                  </div>
                )}
              </div>

              {certificate.credentialUrl && (
                <div className="modal-actions">
                  <a
                    href={certificate.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Verify Credential &#8599;
                  </a>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
