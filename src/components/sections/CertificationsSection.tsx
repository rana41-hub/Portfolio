'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useCallback, useState, type KeyboardEvent } from 'react';
import {
  CERTIFICATES,
  CERTIFICATES_SECTION_HEADER,
} from '@/data/certificates';
import type { CertificateItem } from '@/types/portfolio';

const DynamicCertificateModal = dynamic(
  () => import('../ui/CertificateModal'),
  { ssr: false },
);

const LANDSCAPE_CERTIFICATES = CERTIFICATES.filter((item) => !item.isBadge);
const ARCADE_BADGES = CERTIFICATES.filter((item) => item.isBadge);

export function CertificationsSection() {
  const [activeCertificate, setActiveCertificate] =
    useState<CertificateItem | null>(null);

  const closeModal = useCallback(() => {
    setActiveCertificate(null);
  }, []);

  const handleCardKeyDown = (
    e: KeyboardEvent<HTMLElement>,
    item: CertificateItem,
  ) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveCertificate(item);
    }
  };

  return (
    <section
      className="section"
      id="certifications"
      aria-labelledby="certifications-heading"
    >
      <div className="container">
        <div
          className="section-header"
          data-wireframe=""
          data-wf-label="CERTS_HDR"
        >
          <div>
            <span className="section-tag">
              {CERTIFICATES_SECTION_HEADER.eyebrow}
            </span>
            <h2 id="certifications-heading" className="stacked-title">
              {CERTIFICATES_SECTION_HEADER.titlePrimary}
              <span className="accent">
                {CERTIFICATES_SECTION_HEADER.titleAccent}
              </span>
            </h2>
          </div>
          <p className="section-sub">{CERTIFICATES_SECTION_HEADER.subtitle}</p>
        </div>

        <div className="certs-grid">
          {LANDSCAPE_CERTIFICATES.map((cert, index) => (
            <article
              key={cert.id}
              className="card cert-card"
              data-wireframe=""
              data-wf-label={`CERT_0${index + 1}`}
              tabIndex={0}
              role="button"
              aria-label={`Inspect ${cert.title} certificate issued by ${cert.issuer}`}
              onClick={() => setActiveCertificate(cert)}
              onKeyDown={(e) => handleCardKeyDown(e, cert)}
            >
              <div className="cert-thumb-frame">
                <Image
                  src={cert.imagePath}
                  alt={`${cert.title} — ${cert.issuer}`}
                  fill
                  sizes="(max-width: 767px) 92vw, 540px"
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div className="cert-card-body">
                <div className="cert-card-top">
                  <span className="card-meta">{cert.category}</span>
                  <span className="cert-date">{cert.date}</span>
                </div>
                <h3>{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
                <div className="cert-card-footer">
                  {cert.credentialId ? (
                    <span className="cert-id-pill">
                      ID: {cert.credentialId}
                    </span>
                  ) : (
                    <span className="cert-id-pill">VERIFIED CREDENTIAL</span>
                  )}
                  <span className="cert-inspect-label" aria-hidden="true">
                    Inspect &#8599;
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="badges-strip">
          <div className="badges-strip-header">
            <span className="card-meta">
              {'// GOOGLE CLOUD SKILLS BOOST \u2014 ARCADE TRIVIA'}
            </span>
            <span className="badges-strip-count">04 VERIFIED BADGES</span>
          </div>

          <div className="badges-grid">
            {ARCADE_BADGES.map((badge, index) => (
              <article
                key={badge.id}
                className="card badge-card"
                data-wireframe=""
                data-wf-label={`BADGE_0${index + 1}`}
                tabIndex={0}
                role="button"
                aria-label={`Inspect ${badge.title} badge issued by ${badge.issuer}`}
                onClick={() => setActiveCertificate(badge)}
                onKeyDown={(e) => handleCardKeyDown(e, badge)}
              >
                <div className="badge-thumb-frame">
                  <div className="badge-thumb-inner">
                    <Image
                      src={badge.imagePath}
                      alt={`${badge.title} — ${badge.issuer}`}
                      fill
                      sizes="(max-width: 767px) 42vw, 240px"
                      style={{ objectFit: 'contain' }}
                    />
                  </div>
                </div>
                <div className="badge-card-body">
                  <span className="card-meta">{badge.date}</span>
                  <h3>{badge.title}</h3>
                  <p className="cert-issuer">{badge.issuer}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <DynamicCertificateModal
        certificate={activeCertificate}
        onClose={closeModal}
      />
    </section>
  );
}
