"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Card } from "@/components/ShopSection";
import HomeProductCard from "./HomeProductCard";
import styles from "./HomeCollection.module.css";

/**
 * Phase 02 Revision — premium minimal homepage collection.
 * Presentation only: receives the existing serializable Card data from
 * ShopSection (data fetching/cache/selection unchanged). No carousel,
 * no Quick View — every jacket is visible and one tap from its page.
 */
export default function HomeCollection({ cards }: { cards: Card[] }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  // Content is visible by default (no-JS safe). Only when JS runs and the
  // section starts below the fold do we arm the one-time entrance.
  const [armed, setArmed] = useState(false);
  const [revealed, setRevealed] = useState(false);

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

  const stateClass = armed ? (revealed ? styles.revealed : styles.armed) : "";

  return (
    <section
      ref={sectionRef}
      id="shop"
      className={`${styles.section} ${stateClass}`}
      aria-label="Jacket Junction collection"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.headerText}>
            <p className={styles.eyebrow}>Jacket Junction Collection</p>
            <h2 className={styles.heading}>Choose Your Colour.</h2>
            <p className={styles.support}>
              One signature jacket.
              <br />
              Find the colour that suits your ride.
            </p>
          </div>
          <Link href="/shop" className={styles.viewAll}>
            View All Jackets <span aria-hidden>↗</span>
          </Link>
        </header>

        <div className={styles.grid}>
          {cards.map((card, index) => (
            <div
              key={card.slug}
              className={styles.cell}
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <HomeProductCard card={card} />
            </div>
          ))}
          {/* Fills the empty cell of the two-column mobile grid only;
              hidden where the grid is already complete. */}
          <Link href="/shop" className={styles.exploreTile}>
            <span className={styles.tileEyebrow}>The full collection</span>
            <span className={styles.tileTitle}>
              Explore All Jackets <span aria-hidden>→</span>
            </span>
            <span className={styles.tileNote}>Every colour, one signature jacket.</span>
          </Link>
        </div>

        <div className={styles.actions}>
          <Link href="/shop" className={styles.exploreButton}>
            Explore All Jackets <span aria-hidden>→</span>
          </Link>
          <Link href="/design-your-jacket" className={styles.designLink}>
            Prefer something unique?{" "}
            <span className={styles.designLinkStrong}>
              Design your own jacket <span aria-hidden>↗</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
