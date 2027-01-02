"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Card } from "@/components/ShopSection";
import { formatPrice, getProductViews, sortedSizes } from "./productAssets";
import styles from "./HomeCollection.module.css";

/**
 * Phase 02 Revision — premium minimal homepage product presentation.
 * Real existing photography only; the back view (where a verified photo
 * exists) is downloaded only on hover/focus intent and crossfaded in.
 * No Quick View: tapping the photo or View Jacket opens the product page.
 */
export default function HomeProductCard({ card }: { card: Card }) {
  const [intent, setIntent] = useState(false);
  const views = getProductViews(card);
  const front = views.find((view) => view.id === "front") ?? views[0];
  const back = views.find((view) => view.id === "back");
  const sizes = sortedSizes(card.sizes);
  const inStock = card.stock > 0;

  return (
    <article
      className={styles.card}
      onMouseEnter={() => setIntent(true)}
      onFocus={() => setIntent(true)}
    >
      <Link
        href={`/product/${card.slug}`}
        className={styles.imageLink}
        aria-label={`View ${card.colour || card.name} ${card.name}`}
      >
        <Image
          src={front.image}
          alt={front.alt}
          fill
          sizes="(max-width: 359px) 92vw, (max-width: 767px) 46vw, (max-width: 1023px) 31vw, 400px"
          className={styles.productImage}
        />
        {back && intent ? (
          <Image
            src={back.image}
            alt=""
            aria-hidden
            fill
            sizes="(max-width: 359px) 92vw, (max-width: 767px) 46vw, (max-width: 1023px) 31vw, 400px"
            className={`${styles.productImage} ${styles.backImage}`}
          />
        ) : null}
      </Link>

      <div className={styles.info}>
        <p className={inStock ? styles.stockIn : styles.stockOut}>
          <span className={styles.stockDot} aria-hidden />
          {inStock ? "In stock" : "Sold out"}
        </p>
        <h3 className={styles.colour}>{card.colour || card.name}</h3>
        <p className={styles.category}>{card.name}</p>
        <p className={styles.price}>{formatPrice(card.priceLkr)}</p>
        {sizes.length > 0 ? (
          <p className={styles.sizes} aria-label={`Listed sizes ${sizes.join(", ")}`}>
            {sizes.map((size) => (
              <span key={size}>{size}</span>
            ))}
          </p>
        ) : null}
        <Link href={`/product/${card.slug}`} className={styles.viewLink}>
          View Jacket <span aria-hidden>→</span>
        </Link>
      </div>
    </article>
  );
}
