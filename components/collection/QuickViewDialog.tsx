"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Card } from "@/components/ShopSection";
import { formatPrice, getProductViews, sortedSizes } from "./productAssets";
import styles from "./Collection.module.css";

type Props = {
  card: Card;
  onClose: () => void;
};

/**
 * Informational Quick View only — no cart, checkout or extra data
 * fetching. Native <dialog> provides the focus trap, Escape handling
 * and top-layer rendering above fixed navigation.
 */
export default function QuickViewDialog({ card, onClose }: Props) {
  const views = useMemo(() => getProductViews(card), [card]);
  const [activeView, setActiveView] = useState(0);
  const [loadedViews, setLoadedViews] = useState<ReadonlySet<number>>(
    () => new Set([0]),
  );
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const sizes = sortedSizes(card.sizes);
  const inStock = card.stock > 0;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  const selectView = (viewIndex: number) => {
    setActiveView(viewIndex);
    setLoadedViews((prev) => {
      if (prev.has(viewIndex)) return prev;
      const next = new Set(prev);
      next.add(viewIndex);
      return next;
    });
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="quick-view-colour"
      onClose={onClose}
      onClick={(event) => {
        // Backdrop dismissal: clicks land on the dialog element itself.
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
    >
      <div className={styles.dialogPanel}>
        <button
          ref={closeRef}
          type="button"
          className={styles.dialogClose}
          aria-label="Close quick view"
          onClick={() => dialogRef.current?.close()}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M5 5l14 14M19 5L5 19"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className={styles.dialogStage}>
          <Image
            src="/images/showroom/collection-display.webp"
            alt=""
            aria-hidden="true"
            fill
            sizes="(max-width: 720px) 100vw, 50vw"
            className={styles.alcove}
          />
          <div className={styles.spotlight} aria-hidden="true" />
          <div className={styles.jacketShadow} aria-hidden="true" />
          <span className={styles.jacketWrap}>
            {views.map((view, viewIndex) =>
              loadedViews.has(viewIndex) ? (
                <Image
                  key={view.id}
                  src={view.image}
                  alt={viewIndex === activeView ? view.alt : ""}
                  aria-hidden={viewIndex !== activeView}
                  fill
                  sizes="(max-width: 720px) 80vw, 42vw"
                  className={`${styles.jacketImage} ${
                    viewIndex === activeView ? styles.jacketImageActive : ""
                  }`}
                />
              ) : null,
            )}
          </span>
          <span className={styles.goldLine} aria-hidden="true" />
        </div>

        <div className={styles.dialogInfo}>
          <span className={`${styles.stock} ${inStock ? "" : styles.stockOut}`}>
            <span className={styles.stockDot} aria-hidden="true" />
            {inStock ? "In stock" : "Sold out"}
          </span>
          <h3 id="quick-view-colour" className={styles.colour}>
            {card.colour}
          </h3>
          <p className={styles.productName}>{card.name}</p>
          <p className={styles.price} style={{ marginTop: 18 }}>
            {formatPrice(card.priceLkr)}
          </p>

          {sizes.length > 0 && (
            <>
              <p
                style={{
                  marginTop: 22,
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "var(--muted, #777b80)",
                }}
              >
                Listed sizes
              </p>
              <ul className={styles.sizes} aria-label="Listed sizes">
                {sizes.map((size) => (
                  <li key={size}>{size}</li>
                ))}
              </ul>
            </>
          )}

          {views.length > 1 && (
            <div
              className={styles.thumbs}
              role="group"
              aria-label={`Inspect ${card.colour} jacket views`}
            >
              {views.map((view, viewIndex) => (
                <button
                  key={view.id}
                  type="button"
                  className={styles.thumbButton}
                  aria-pressed={viewIndex === activeView}
                  aria-label={`Show ${view.label.toLowerCase()} view`}
                  onClick={() => selectView(viewIndex)}
                >
                  <Image
                    src={view.image}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="64px"
                    className={styles.thumbImage}
                  />
                  <span className={styles.thumbLabel}>{view.label}</span>
                </button>
              ))}
            </div>
          )}

          <div className={styles.dialogCta}>
            <Link href={`/product/${card.slug}`}>
              View Full Details <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </dialog>
  );
}
