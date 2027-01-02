"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChooseVisual,
  DeliveryVisual,
  OrderVisual,
  PaymentVisual,
  WHATSAPP_HREF,
  WhatsAppIcon,
} from "./OrderVisuals";
import styles from "./OrderingJourney.module.css";

const steps = [
  {
    num: "01",
    short: "Choose",
    title: "Choose Your Jacket",
    body: "Select your favourite colour and find your size using our size guide.",
  },
  {
    num: "02",
    short: "Order",
    title: "Place Your Order",
    body: "Order through our website or contact us directly on WhatsApp.",
  },
  {
    num: "03",
    short: "Delivery",
    title: "Island-Wide Delivery",
    body: "We confirm your order by phone or WhatsApp and arrange delivery to your address.",
  },
  {
    num: "04",
    short: "Pay",
    title: "Pay on Delivery",
    body: "Pay in cash when your jacket arrives. No advance payment required.",
  },
] as const;

const visuals = [ChooseVisual, OrderVisual, DeliveryVisual, PaymentVisual];

export default function OrderingJourney() {
  const [active, setActive] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const desktopTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mobileTabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onTabKeyDown = (
    event: React.KeyboardEvent,
    index: number,
    refs: React.MutableRefObject<Array<HTMLButtonElement | null>>,
  ) => {
    let next: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % steps.length;
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index + steps.length - 1) % steps.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = steps.length - 1;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <section
      id="how-to-order"
      ref={sectionRef}
      className={`${styles.section} ${revealed ? styles.revealed : ""}`}
      aria-labelledby="how-to-order-heading"
    >
      <div className={styles.container}>
        <div className={styles.layout}>
          <header className={styles.header}>
            <p className={styles.eyebrow}>How to Order</p>
            <h2 id="how-to-order-heading" className={styles.heading}>
              From Our Store
              <br />
              to <span>Your Door.</span>
            </h2>
            <p className={styles.support}>
              Choose your jacket, place your order and pay when it arrives.
            </p>
          </header>

          {/* Mobile / tablet progress navigation */}
          <div className={styles.mobileNav} role="tablist" aria-label="Ordering steps">
            {steps.map((step, i) => (
              <button
                key={step.num}
                ref={(el) => {
                  mobileTabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`order-mobile-tab-${i}`}
                aria-selected={active === i}
                aria-controls={`order-panel-${i}`}
                tabIndex={active === i ? 0 : -1}
                className={`${styles.mobileTab} ${active === i ? styles.mobileTabActive : ""} ${i < active ? styles.mobileTabDone : ""}`}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onTabKeyDown(e, i, mobileTabRefs)}
              >
                <span className={styles.mobileTabBar} aria-hidden="true" />
                <span className={styles.mobileTabNum}>{step.num}</span>
                <span className={styles.mobileTabLabel}>{step.short}</span>
              </button>
            ))}
          </div>

          {/* Visual stage */}
          <div className={styles.stage}>
            {visuals.map((Visual, i) => (
              <div
                key={steps[i].num}
                id={`order-panel-${i}`}
                role="tabpanel"
                aria-labelledby={`order-tab-${i}`}
                aria-hidden={active !== i}
                className={`${styles.panel} ${active === i ? styles.panelActive : ""}`}
              >
                <Visual />
              </div>
            ))}
            <span className={styles.stageStep} aria-hidden="true">
              {steps[active].num} / 04
            </span>
          </div>

          {/* Active step text (mobile / tablet) */}
          <div className={styles.mobileText} aria-live="polite">
            <h3>
              <span>{steps[active].num}</span> {steps[active].title}
            </h3>
            <p>{steps[active].body}</p>
          </div>

          <div className={styles.prevNext}>
            <button
              type="button"
              className={styles.prevNextBtn}
              disabled={active === 0}
              onClick={() => setActive((a) => Math.max(0, a - 1))}
            >
              <span aria-hidden="true">←</span> Previous
            </button>
            <span className={styles.prevNextCount} aria-hidden="true">
              Step {active + 1} of 4
            </span>
            <button
              type="button"
              className={styles.prevNextBtn}
              disabled={active === steps.length - 1}
              onClick={() => setActive((a) => Math.min(steps.length - 1, a + 1))}
            >
              Next <span aria-hidden="true">→</span>
            </button>
          </div>

          {/* Desktop numbered steps */}
          <div className={styles.steps}>
            <span className={styles.rail} aria-hidden="true">
              <span
                className={styles.railFill}
                style={{ transform: `scaleY(${active / (steps.length - 1)})` }}
              />
            </span>
            <div role="tablist" aria-label="Ordering steps" aria-orientation="vertical">
              {steps.map((step, i) => (
                <button
                  key={step.num}
                  ref={(el) => {
                    desktopTabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`order-tab-${i}`}
                  aria-selected={active === i}
                  aria-controls={`order-panel-${i}`}
                  tabIndex={active === i ? 0 : -1}
                  className={`${styles.step} ${active === i ? styles.stepActive : ""}`}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onTabKeyDown(e, i, desktopTabRefs)}
                >
                  <span className={styles.stepNum}>{step.num}</span>
                  <span className={styles.stepText}>
                    <span className={styles.stepTitle}>{step.title}</span>
                    <span className={styles.stepBodyWrap}>
                      <span className={styles.stepBody}>{step.body}</span>
                    </span>
                  </span>
                  <span className={styles.stepArrow} aria-hidden="true">
                    →
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Final call to action */}
        <div className={styles.cta}>
          <div className={styles.ctaText}>
            <h3>Ready to Ride?</h3>
            <p>Choose your favourite jacket and pay when it arrives.</p>
          </div>
          <div className={styles.ctaPrice} aria-label="Rs. 2,950 plus Rs. 400 delivery, Rs. 3,350 total for one jacket">
            <span>
              <strong>Rs. 2,950</strong>
              <small>+ Rs. 400 delivery</small>
            </span>
            <span className={styles.ctaTotal}>
              <strong>Rs. 3,350</strong>
              <small>total for one jacket</small>
            </span>
          </div>
          <div className={styles.ctaActions}>
            <a href="#shop" className={styles.btnDarkLarge}>
              Shop Jackets <span aria-hidden="true">→</span>
            </a>
            <a href={WHATSAPP_HREF} className={styles.btnWhatsLarge}>
              <WhatsAppIcon /> Order on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
