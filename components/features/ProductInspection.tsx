"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FEATURES, FULL_JACKET, HOTSPOTS } from "./featureData";
import styles from "./ProductInspection.module.css";

/**
 * Phase 03 — premium interactive product inspection.
 * Customer-controlled only: no scroll chapters, no sticky stage,
 * no scroll listeners. One olive jacket, real photographs, detail
 * crops of those same photographs. Secondary photos load on intent.
 */
export default function ProductInspection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(new Set());
  const [armed, setArmed] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const expandRef = useRef<HTMLButtonElement | null>(null);

  const active = FEATURES.find((f) => f.id === activeId) ?? null;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) return;
    setArmed(true);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const intent = (id: string) =>
    setLoaded((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));

  const select = (id: string) => {
    intent(id);
    setActiveId((prev) => (prev === id ? null : id));
  };

  const openViewer = () => {
    dialogRef.current?.showModal();
  };
  const closeViewer = () => {
    dialogRef.current?.close();
    expandRef.current?.focus();
  };

  const stateClass = armed ? (revealed ? styles.revealed : styles.armed) : "";
  const viewerImage = active
    ? { src: active.image, alt: active.alt, title: active.title }
    : { src: FULL_JACKET.image, alt: FULL_JACKET.alt, title: "Olive Green — Front" };

  return (
    <section
      ref={sectionRef}
      id="why"
      className={`${styles.section} ${stateClass}`}
      aria-label="Jacket Junction product details"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>The Details</p>
          <h2 className={styles.heading}>
            Built for
            <br />
            Every Ride.
          </h2>
          <p className={styles.support}>
            Discover the details that make every journey more comfortable.
          </p>
        </header>

        <div className={styles.stage}>
          <div className={styles.stageGlow} aria-hidden />
          <p className={styles.viewLabel} aria-live="polite">
            {active ? active.viewLabel : FULL_JACKET.viewLabel}
          </p>
          <button
            ref={expandRef}
            type="button"
            className={styles.expandButton}
            aria-label={`Enlarge photo: ${viewerImage.title}`}
            onClick={openViewer}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className={styles.imageBox}>
            <div
              className={`${styles.layer} ${active ? styles.layerHidden : ""}`}
              aria-hidden={active !== null}
            >
              <Image
                src={FULL_JACKET.image}
                alt={active ? "" : FULL_JACKET.alt}
                fill
                sizes="(max-width: 1023px) 92vw, 680px"
                className={styles.photo}
                loading="lazy"
              />
            </div>
            {FEATURES.filter((f) => loaded.has(f.id)).map((feature) => (
              <div
                key={feature.id}
                className={`${styles.layer} ${
                  activeId === feature.id ? "" : styles.layerHidden
                }`}
                aria-hidden={activeId !== feature.id}
              >
                <Image
                  src={feature.image}
                  alt={activeId === feature.id ? feature.alt : ""}
                  fill
                  sizes="(max-width: 1023px) 92vw, 680px"
                  className={styles.photo}
                  style={{
                    transform: `scale(${feature.scale})`,
                    transformOrigin: feature.origin,
                  }}
                  loading="lazy"
                />
              </div>
            ))}

            {!active &&
              HOTSPOTS.map((spot) => (
                <button
                  key={spot.label}
                  type="button"
                  className={`${styles.hotspot} ${
                    hoveredId === spot.featureId ? styles.hotspotActive : ""
                  }`}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  aria-label={spot.label}
                  onMouseEnter={() => {
                    setHoveredId(spot.featureId);
                    intent(spot.featureId);
                  }}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => {
                    setHoveredId(spot.featureId);
                    intent(spot.featureId);
                  }}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => select(spot.featureId)}
                >
                  <span className={styles.hotspotRing} aria-hidden>
                    <span className={styles.hotspotDot} />
                  </span>
                  <span className={styles.hotspotLabel} aria-hidden>
                    {FEATURES.find((f) => f.id === spot.featureId)?.title}
                  </span>
                </button>
              ))}
          </div>

          <div className={styles.stageShadow} aria-hidden />
          {active && (
            <button
              type="button"
              className={styles.backButton}
              onClick={() => setActiveId(null)}
            >
              ← Back to Full Jacket
            </button>
          )}
        </div>

        <div className={styles.details}>
          <ul className={styles.featureList}>
            {FEATURES.map((feature) => {
              const isActive = activeId === feature.id;
              return (
                <li
                  key={feature.id}
                  className={`${styles.featureItem} ${
                    isActive ? styles.featureActive : ""
                  } ${hoveredId === feature.id ? styles.featureHovered : ""}`}
                >
                  <button
                    type="button"
                    className={styles.featureButton}
                    aria-expanded={isActive}
                    aria-controls={`feature-panel-${feature.id}`}
                    onMouseEnter={() => intent(feature.id)}
                    onFocus={() => intent(feature.id)}
                    onClick={() => select(feature.id)}
                  >
                    <span className={styles.featureNumber}>{feature.number}</span>
                    <span className={styles.featureTitle}>{feature.title}</span>
                    <span className={styles.featureChevron} aria-hidden>
                      {isActive ? "−" : "+"}
                    </span>
                  </button>
                  <div
                    id={`feature-panel-${feature.id}`}
                    className={styles.featurePanel}
                    hidden={!isActive}
                  >
                    <p className={styles.featureBody}>{feature.body}</p>
                    {isActive && (
                      <span className={styles.panelThumb}>
                        <Image
                          src={feature.image}
                          alt=""
                          fill
                          sizes="112px"
                          className={styles.photo}
                          style={{
                            transform: `scale(${feature.scale})`,
                            transformOrigin: feature.origin,
                          }}
                          loading="lazy"
                        />
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          <a href="#shop" className={styles.cta}>
            Explore Jackets <span aria-hidden>→</span>
          </a>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.viewer}
        aria-label={viewerImage.title}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeViewer();
        }}
        onClose={() => expandRef.current?.focus()}
      >
        <div className={styles.viewerInner}>
          <div className={styles.viewerBar}>
            <p className={styles.viewerTitle}>{viewerImage.title}</p>
            <button
              type="button"
              className={styles.viewerClose}
              aria-label="Close enlarged photo"
              onClick={closeViewer}
              autoFocus
            >
              ×
            </button>
          </div>
          <div
            className={styles.viewerImageBox}
            style={active?.id === "bottom-hem" ? {
              overflow: "hidden",
              width: "min(100%, calc((100dvh - 150px) * 1312 / 1199))",
              marginInline: "auto",
            } : undefined}
          >
            <Image
              src={viewerImage.src}
              style={active?.id === "bottom-hem" ? {
                transform: `scale(${active.scale})`,
                transformOrigin: active.origin,
              } : undefined}
              alt={viewerImage.alt}
              fill
              sizes="92vw"
              className={styles.photo}
            />
          </div>
        </div>
      </dialog>
    </section>
  );
}
