"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import type { Card } from "@/components/ShopSection";
import CollectionProduct from "./CollectionProduct";
import QuickViewDialog from "./QuickViewDialog";
import styles from "./Collection.module.css";

const COUNT_WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six"];

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={direction === "left" ? "M14.5 5.5L8 12l6.5 6.5" : "M9.5 5.5L16 12l-6.5 6.5"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CollectionGallery({ cards }: { cards: Card[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [entered, setEntered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [quickViewIndex, setQuickViewIndex] = useState<number | null>(null);
  const scrollRaf = useRef<number | null>(null);

  // Scroll entrance, once. Content is visible by default (no-JS safe);
  // JS arms the pre-state, then IntersectionObserver reveals it.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    setArmed(true);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleScroll = useCallback(() => {
    if (scrollRaf.current !== null) return;
    scrollRaf.current = requestAnimationFrame(() => {
      scrollRaf.current = null;
      const track = trackRef.current;
      if (!track || track.children.length === 0) return;
      const first = track.children[0] as HTMLElement;
      const second = track.children[1] as HTMLElement | undefined;
      const step = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
      if (step <= 0) return;
      const index = Math.round((track.scrollLeft + 2) / step);
      setActiveIndex(Math.max(0, Math.min(cards.length - 1, index)));
    });
  }, [cards.length]);

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const target = track.children[index] as HTMLElement | undefined;
    if (!target) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: target.offsetLeft - (track.children[0] as HTMLElement).offsetLeft,
      behavior: reduceMotion ? "auto" : "smooth",
    });
    setActiveIndex(index);
  }, []);

  const total = cards.length;
  const description =
    total > 0 && total <= 6
      ? `${COUNT_WORDS[total]} featured colour${total === 1 ? "" : "s"}. One signature rider jacket. Explore the collection and find your fit.`
      : "Explore our signature rider jackets and find the colour that suits your ride.";

  return (
    <section
      id="shop"
      ref={sectionRef}
      className={`${styles.section} ${armed ? styles.armed : ""} ${entered ? styles.entered : ""}`}
      aria-label="Jacket collection"
    >
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className={styles.reveal}>
            <p className={styles.eyebrow}>The Collection</p>
            <h2 className={styles.heading}>
              Find Your
              <br />
              <span className={styles.headingGold}>Ride.</span>
            </h2>
          </div>
          <div
            className={`${styles.headerSide} ${styles.reveal}`}
            style={{ "--reveal-delay": "90ms" } as CSSProperties}
          >
            <p className={styles.description}>{description}</p>
            <Link href="/shop" className={styles.viewAll}>
              View All Jackets <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div
          ref={trackRef}
          className={styles.gallery}
          onScroll={handleScroll}
          aria-label="Featured jackets"
        >
          {cards.map((card, index) => (
            <CollectionProduct
              key={card.slug}
              card={card}
              index={index}
              total={total}
              dimmed={hoveredIndex !== null && hoveredIndex !== index}
              onHoverChange={setHoveredIndex}
              onQuickView={setQuickViewIndex}
            />
          ))}
        </div>

        {total > 1 && (
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.controlButton}
              aria-label="Previous jacket"
              disabled={activeIndex === 0}
              onClick={() => scrollToIndex(Math.max(0, activeIndex - 1))}
            >
              <Chevron direction="left" />
            </button>
            <div className={styles.progress} aria-hidden="true">
              <span className={styles.progressLabel}>
                <strong>{String(activeIndex + 1).padStart(2, "0")}</strong> /{" "}
                {String(total).padStart(2, "0")}
              </span>
              <span className={styles.progressTrack}>
                <span
                  className={styles.progressFill}
                  style={{ transform: `scaleX(${(activeIndex + 1) / total})` }}
                />
              </span>
            </div>
            <span className="sr-only" role="status">
              Showing jacket {activeIndex + 1} of {total}: {cards[activeIndex]?.colour}
            </span>
            <button
              type="button"
              className={styles.controlButton}
              aria-label="Next jacket"
              disabled={activeIndex >= total - 1}
              onClick={() => scrollToIndex(Math.min(total - 1, activeIndex + 1))}
            >
              <Chevron direction="right" />
            </button>
          </div>
        )}

        <div
          className={`${styles.actions} ${styles.reveal}`}
          style={{ "--reveal-delay": "360ms" } as CSSProperties}
        >
          <Link href="/shop" className={styles.actionPrimary}>
            Explore All Jackets <span aria-hidden="true">→</span>
          </Link>
          <Link href="/design-your-jacket" className={styles.actionSecondary}>
            Design Your Own <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {quickViewIndex !== null && cards[quickViewIndex] && (
        <QuickViewDialog
          key={cards[quickViewIndex].slug}
          card={cards[quickViewIndex]}
          onClose={() => {
            const index = quickViewIndex;
            setQuickViewIndex(null);
            // Restore focus to the Quick View button that opened it.
            requestAnimationFrame(() => {
              trackRef.current
                ?.querySelectorAll<HTMLButtonElement>('button[aria-haspopup="dialog"]')
                [index]?.focus();
            });
          }}
        />
      )}
    </section>
  );
}
