"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import NavBar from "@/components/NavBar";
import styles from "./hero/Hero.module.css";

/**
 * Phase 01 — Premium Interactive Showroom Hero.
 *
 * Frontend visual redesign only. Product data below mirrors the three
 * products the website already supports (see ShopSection fallback cards
 * and app/product/[slug]); prices, WhatsApp number/message format,
 * anchors and destinations are the existing ones, unchanged.
 *
 * No accurate jacket GLB exists in the repo (only human models for the
 * separate customizer), so this is a layered 2.5D showroom built from
 * the real product photography — no fake 360 rotation.
 */

type JacketView = { id: string; label: string; image: string; alt: string };

type FeaturedJacket = {
  id: string;
  slug: string;
  colour: string;
  swatch: string;
  glow: string;
  views: JacketView[];
};

const jackets: FeaturedJacket[] = [
  {
    id: "olive",
    slug: "olive-green-premium-rider-jacket",
    colour: "Olive Green",
    swatch: "linear-gradient(135deg, #6b7247 0 62%, #2e3320 62% 100%)",
    glow: "rgba(139, 148, 92, 0.34)",
    views: [
      {
        id: "front",
        label: "Front",
        image: "/images/products/olive-green-jacket/front-cutout.webp",
        alt: "Premium Rider Jacket in olive green, front view",
      },
      {
        id: "side",
        label: "Side",
        image: "/images/products/olive-green-jacket/side.webp",
        alt: "Premium Rider Jacket in olive green, side view",
      },
      {
        id: "back",
        label: "Back",
        image: "/images/products/olive-green-jacket/back.webp",
        alt: "Premium Rider Jacket in olive green, back view",
      },
      {
        id: "inside",
        label: "Inside",
        image: "/images/products/olive-green-jacket/inside.webp",
        alt: "Premium Rider Jacket in olive green, quilted inside view",
      },
    ],
  },
  {
    id: "red",
    slug: "red-grey-premium-rider-jacket",
    colour: "Red + Slate Grey",
    swatch: "linear-gradient(135deg, #c81e2b 0 50%, #43586b 50% 100%)",
    glow: "rgba(190, 44, 58, 0.30)",
    views: [
      {
        id: "front",
        label: "Front",
        image: "/images/products/red-grey-jacket/front-cutout.webp",
        alt: "Premium Rider Jacket in red and slate grey, front view",
      },
      {
        id: "back",
        label: "Back",
        image: "/images/products/red-grey-jacket/back.webp",
        alt: "Premium Rider Jacket in red and slate grey, back view",
      },
    ],
  },
  {
    id: "blue",
    slug: "blue-black-premium-rider-jacket",
    colour: "Blue + Black",
    swatch: "linear-gradient(135deg, #0d8fd6 0 50%, #15181b 50% 100%)",
    glow: "rgba(35, 130, 190, 0.30)",
    views: [
      {
        id: "front",
        label: "Front",
        image: "/images/products/blue-black-jacket/front-cutout.webp",
        alt: "Premium Rider Jacket in blue and black, front view",
      },
      {
        id: "back",
        label: "Back",
        image: "/images/products/blue-black-jacket/back.webp",
        alt: "Premium Rider Jacket in blue and black, back view",
      },
    ],
  },
];

const pad = (value: number) => String(value).padStart(2, "0");

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [viewId, setViewId] = useState("front");
  const sectionRef = useRef<HTMLElement | null>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const parallaxFrame = useRef<number | null>(null);

  const jacket = jackets[index];
  const view = jacket.views.find((item) => item.id === viewId) ?? jacket.views[0];

  const selectJacket = useCallback((next: number) => {
    setIndex(((next % jackets.length) + jackets.length) % jackets.length);
    setViewId("front");
  }, []);

  /* Subtle desktop camera parallax. Fine pointers only, and never when
     the customer prefers reduced motion. Movement is written to CSS
     variables; each layer multiplies them by a different amount. */
  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const section = sectionRef.current;
    if (!section || event.pointerType !== "mouse") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = section.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    if (parallaxFrame.current !== null) return;
    parallaxFrame.current = window.requestAnimationFrame(() => {
      section.style.setProperty("--mx", x.toFixed(3));
      section.style.setProperty("--my", y.toFixed(3));
      parallaxFrame.current = null;
    });
  };

  const resetParallax = () => {
    const section = sectionRef.current;
    if (!section) return;
    section.style.setProperty("--mx", "0");
    section.style.setProperty("--my", "0");
  };

  /* Horizontal swipe changes colour; vertical scrolling stays natural
     (touch-action: pan-y on the stage, and we only act on clearly
     horizontal gestures). */
  const handleStagePointerDown = (event: React.PointerEvent) => {
    pointerStart.current = { x: event.clientX, y: event.clientY };
  };

  const handleStagePointerUp = (event: React.PointerEvent) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      selectJacket(index + (dx < 0 ? 1 : -1));
    }
  };

  const handleControlsKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectJacket(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectJacket(index - 1);
    }
  };

  const whatsappHref = `https://wa.me/94775527349?text=${encodeURIComponent(
    `Hi Jacket Junction, I want the ${jacket.colour} jacket`,
  )}`;

  return (
    <>
      <NavBar />
      <section
        ref={sectionRef}
        className={styles.hero}
        aria-label="Jacket Junction premium rider jackets"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetParallax}
      >
        <div className={styles.bgWrap} aria-hidden>
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet="/images/showroom/showroom-mobile.webp"
            />
            <source
              media="(max-width: 1023px)"
              srcSet="/images/showroom/showroom-tablet.webp"
            />
            {/* Art-directed responsive showroom background; <picture> lets
                the browser download only the matching variant. */}
            <img
              src="/images/showroom/showroom-desktop.webp"
              alt=""
              className={styles.bgImage}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <div className={styles.bgShade} />
        </div>

        <div className={styles.inner}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>
              Jacket Junction <span aria-hidden>/</span> Sri Lanka
            </p>
            <h1 className={styles.headline}>
              <span className={styles.headlineLine}>Own the</span>
              <span className={`${styles.headlineLine} ${styles.headlineGold}`}>
                Road.
              </span>
            </h1>
            <p className={styles.description}>
              Premium rider jackets made for Sri Lankan roads.
            </p>
          </div>

          <div
            className={styles.stage}
            onPointerDown={handleStagePointerDown}
            onPointerUp={handleStagePointerUp}
            onPointerCancel={() => {
              pointerStart.current = null;
            }}
          >
            <div
              className={styles.glow}
              aria-hidden
              style={{ background: `radial-gradient(closest-side, ${jacket.glow}, transparent)` }}
            />
            <div className={styles.jacketParallax}>
              <div className={styles.jacketWrap}>
                <Image
                  key={`${jacket.id}-${view.id}`}
                  src={view.image}
                  alt={view.alt}
                  fill
                  preload={index === 0 && view.id === "front"}
                  fetchPriority={index === 0 && view.id === "front" ? "high" : "auto"}
                  sizes="(max-width: 767px) 92vw, (max-width: 1023px) 62vw, 44vw"
                  className={styles.jacketImage}
                  draggable={false}
                />
                <div className={styles.contactShadow} aria-hidden />
              </div>
            </div>

            <div className={styles.stageMeta}>
              <div className={styles.metaTop}>
                <p className={styles.productName}>{jacket.colour}</p>
                <p className={styles.productIndex} aria-hidden>
                  {pad(index + 1)} <span>/ {pad(jackets.length)}</span>
                </p>
              </div>
              <div className={styles.metaBottom}>
                <p className={styles.productKind}>
                  <span className={styles.kindLabel}>Premium Rider Jacket</span>
                  <span className={styles.mobilePrice}>Rs. 2,950</span>
                </p>
                <a className={styles.viewJacket} href={`/product/${jacket.slug}`}>
                  View jacket <span aria-hidden>→</span>
                </a>
              </div>
            </div>

            <div
              className={styles.controls}
              onKeyDown={handleControlsKeyDown}
            >
              <button
                type="button"
                className={styles.arrowButton}
                aria-label="Previous jacket colour"
                onClick={() => selectJacket(index - 1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>

              <div className={styles.swatches} id="colours" role="group" aria-label="Choose jacket colour">
                {jackets.map((item, itemIndex) => (
                  <button
                    key={item.id}
                    type="button"
                    className={styles.swatchButton}
                    aria-label={`Show ${item.colour} jacket`}
                    aria-pressed={itemIndex === index}
                    onClick={() => selectJacket(itemIndex)}
                  >
                    <span
                      className={styles.swatch}
                      style={{ background: item.swatch }}
                      aria-hidden
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                className={styles.arrowButton}
                aria-label="Next jacket colour"
                onClick={() => selectJacket(index + 1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>

              <div className={styles.viewSwitch} role="group" aria-label="Jacket view">
                {jacket.views.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={styles.viewButton}
                    aria-pressed={item.id === view.id}
                    onClick={() => setViewId(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <p className={styles.srOnly} aria-live="polite">
              {jacket.colour} Premium Rider Jacket, Rs. 2,950
            </p>
          </div>

          <div className={styles.actions}>
            <p className={styles.priceBlock}>
              <span className={styles.price}>Rs. 2,950</span>
              <span className={styles.priceNote}>
                Cash on Delivery · Island-wide Delivery
              </span>
            </p>
            <div className={styles.buttonRow}>
              <a href="#shop" className={styles.primaryButton}>
                Shop Jackets
                <span aria-hidden>→</span>
              </a>
              <a href="/design-your-jacket" className={styles.secondaryButton}>
                Design Your Own
              </a>
            </div>
            <a href={whatsappHref} className={styles.whatsappLink}>
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z" />
              </svg>
              Order on WhatsApp
            </a>
          </div>
        </div>

        <div id="delivery" className={styles.deliveryStrip}>
          <p>Cash on Delivery</p>
          <p>Delivery Rs. 400</p>
          <p>In 3 days</p>
        </div>
      </section>
    </>
  );
}
