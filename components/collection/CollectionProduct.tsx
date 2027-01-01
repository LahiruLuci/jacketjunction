"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Card } from "@/components/ShopSection";
import { formatPrice, getProductViews, sortedSizes } from "./productAssets";
import styles from "./Collection.module.css";

function ExpandIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type Props = {
  card: Card;
  index: number;
  total: number;
  dimmed: boolean;
  onHoverChange: (index: number | null) => void;
  onQuickView: (index: number) => void;
};

export default function CollectionProduct({
  card,
  index,
  total,
  dimmed,
  onHoverChange,
  onQuickView,
}: Props) {
  const views = useMemo(() => getProductViews(card), [card]);
  const [activeView, setActiveView] = useState(0);
  // Only views the customer has actually asked for are rendered, so
  // side/back/inside photos are not downloaded on initial page load.
  const [loadedViews, setLoadedViews] = useState<ReadonlySet<number>>(
    () => new Set([0]),
  );
  const sizes = sortedSizes(card.sizes);
  const inStock = card.stock > 0;
  const counter = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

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
    <article
      className={`${styles.bay} ${styles.reveal} ${dimmed ? styles.bayDimmed : ""}`}
      style={{ "--reveal-delay": `${index * 110}ms` } as CSSProperties}
      onMouseEnter={() => onHoverChange(index)}
      onMouseLeave={() => onHoverChange(null)}
      onFocus={() => onHoverChange(index)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) onHoverChange(null);
      }}
      aria-label={`${card.colour} ${card.name}`}
    >
      <div className={styles.stage}>
        <Image
          src="/images/showroom/collection-display.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 640px) 86vw, (max-width: 1024px) 50vw, 33vw"
          className={styles.alcove}
        />
        <div className={styles.spotlight} aria-hidden="true" />
        <div className={styles.jacketShadow} aria-hidden="true" />
        <Link
          href={`/product/${card.slug}`}
          className={styles.stageLink}
          aria-label={`View ${card.colour} ${card.name}`}
          draggable={false}
        >
          <span className={styles.jacketWrap}>
            {views.map((view, viewIndex) =>
              loadedViews.has(viewIndex) ? (
                <Image
                  key={view.id}
                  src={view.image}
                  alt={viewIndex === activeView ? view.alt : ""}
                  aria-hidden={viewIndex !== activeView}
                  fill
                  sizes="(max-width: 640px) 72vw, (max-width: 1024px) 42vw, 28vw"
                  className={`${styles.jacketImage} ${
                    viewIndex === activeView ? styles.jacketImageActive : ""
                  }`}
                  draggable={false}
                />
              ) : null,
            )}
          </span>
        </Link>
        <span className={styles.bayNumber} aria-hidden="true">
          {String(index + 1).padStart(2, "0")} <em>/ {String(total).padStart(2, "0")}</em>
        </span>
        <button
          type="button"
          className={styles.quickViewButton}
          onClick={() => onQuickView(index)}
          aria-label={`Quick view ${card.colour} ${card.name}`}
          aria-haspopup="dialog"
        >
          <ExpandIcon />
        </button>
        <span className={styles.goldLine} aria-hidden="true" />
      </div>

      <div className={styles.info}>
        <div className={styles.infoTop}>
          <span className={styles.counter}>
            <strong>{counter.split(" / ")[0]}</strong> / {counter.split(" / ")[1]}
          </span>
          <span className={`${styles.stock} ${inStock ? "" : styles.stockOut}`}>
            <span className={styles.stockDot} aria-hidden="true" />
            {inStock ? "In stock" : "Sold out"}
          </span>
        </div>

        <h3 className={styles.colour}>{card.colour}</h3>
        <p className={styles.productName}>{card.name}</p>

        {sizes.length > 0 && (
          <ul className={styles.sizes} aria-label="Listed sizes">
            {sizes.map((size) => (
              <li key={size}>{size}</li>
            ))}
          </ul>
        )}

        <div className={styles.priceRow}>
          <p className={styles.price}>{formatPrice(card.priceLkr)}</p>
          <Link href={`/product/${card.slug}`} className={styles.viewJacket}>
            View Jacket <span aria-hidden="true">↗</span>
          </Link>
        </div>

        {views.length > 1 && (
          <div
            className={styles.viewSelector}
            role="group"
            aria-label={`Inspect ${card.colour} jacket views`}
          >
            {views.map((view, viewIndex) => (
              <button
                key={view.id}
                type="button"
                className={styles.viewButton}
                aria-pressed={viewIndex === activeView}
                aria-label={`Show ${view.label.toLowerCase()} view of ${card.colour} jacket`}
                onClick={() => selectView(viewIndex)}
              >
                {view.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
