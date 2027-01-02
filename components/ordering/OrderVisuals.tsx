import Image from "next/image";
import styles from "./OrderingJourney.module.css";

export const WHATSAPP_HREF =
  "https://wa.me/94775527349?text=Hi%20Jacket%20Junction%2C%20I%20want%20to%20order%20a%20jacket";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Zm-3.5 5.5c.2-.5.9-.5 1.1 0l.7 1.6c.1.3 0 .6-.2.8l-.5.5a6.5 6.5 0 0 0 2.9 2.9l.5-.5c.2-.2.5-.3.8-.2l1.6.7c.5.2.5.9 0 1.1-2.9 1.4-8.3-4-6.9-6.9Z" />
    </svg>
  );
}

export { WhatsAppIcon };

/* Step 01 — featured jackets fan */
export function ChooseVisual() {
  return (
    <div className={styles.choose}>
      <div className={styles.fan} role="img" aria-label="Featured Jacket Junction colours: red and grey, olive green, and blue and black rider jackets">
        <span className={`${styles.ground} ${styles.groundLeft}`} aria-hidden="true" />
        <span className={`${styles.ground} ${styles.groundCentre}`} aria-hidden="true" />
        <span className={`${styles.ground} ${styles.groundRight}`} aria-hidden="true" />
        <div className={`${styles.jacket} ${styles.jacketLeft}`}>
          <Image src="/images/products/red-grey-jacket/front-cutout.webp" alt="" fill sizes="(max-width: 767px) 42vw, 320px" className={styles.jacketImg} />
        </div>
        <div className={`${styles.jacket} ${styles.jacketRight}`}>
          <Image src="/images/products/blue-black-jacket/front-cutout.webp" alt="" fill sizes="(max-width: 767px) 42vw, 320px" className={styles.jacketImg} />
        </div>
        <div className={`${styles.jacket} ${styles.jacketCentre}`}>
          <Image src="/images/products/olive-green-jacket/front-cutout.webp" alt="" fill sizes="(max-width: 767px) 50vw, 380px" className={styles.jacketImg} />
        </div>
      </div>
      <div className={styles.chooseCaption}>
        <p>
          Choose your colour. <span>Find your fit.</span>
        </p>
        <a href="#sizes" className={styles.textLink}>
          View size guide <span aria-hidden="true">↗</span>
        </a>
      </div>
      <p className={styles.stageNote}>Featured examples — see every colour in the shop.</p>
    </div>
  );
}

/* Step 02 — example WhatsApp conversation in a CSS smartphone */
const messages = [
  { from: "customer", text: "Hi, I would like to order an Olive Green jacket in size M." },
  { from: "shop", text: "Great! Please send your name, contact number and delivery address." },
  { from: "customer", text: "Can I pay when it arrives?" },
  { from: "shop", text: "Yes. Cash on Delivery is available." },
] as const;

export function OrderVisual() {
  return (
    <div className={styles.order}>
      <div className={styles.phone} role="img" aria-label="Example WhatsApp conversation ordering an Olive Green jacket, size M, with Cash on Delivery">
        <div className={styles.phoneScreen}>
          <div className={styles.phoneHeader}>
            <span className={styles.phoneAvatar} aria-hidden="true">JJ</span>
            <span className={styles.phoneHeadText}>
              <strong>Jacket Junction</strong>
              <small>Example conversation</small>
            </span>
          </div>
          <div className={styles.phoneBody} aria-hidden="true">
            {messages.map((m, i) => (
              <p
                key={m.text}
                className={`${styles.bubble} ${m.from === "customer" ? styles.bubbleCustomer : styles.bubbleShop}`}
                style={{ animationDelay: `${i * 350}ms` }}
              >
                {m.text}
              </p>
            ))}
          </div>
          <div className={styles.phoneInput} aria-hidden="true">
            <span className={styles.phoneInputBar}>Message</span>
            <span className={styles.phoneInputBtn}>➤</span>
          </div>
        </div>
      </div>
      <div className={styles.stageActions}>
        <a href="#shop" className={styles.btnDark}>
          Shop Online
        </a>
        <a href={WHATSAPP_HREF} className={styles.btnWhats}>
          <WhatsAppIcon /> Order on WhatsApp
        </a>
      </div>
    </div>
  );
}

/* Step 03 — closed parcel + abstract delivery route */
export function DeliveryVisual() {
  return (
    <div className={styles.delivery}>
      <div className={styles.parcelWrap}>
        <svg className={styles.route} viewBox="0 0 640 220" aria-hidden="true" preserveAspectRatio="none">
          <path className={styles.routeTrack} d="M28 168 C 180 52, 340 196, 468 92 C 540 34, 584 30, 606 34" fill="none" />
          <path className={styles.routeDraw} d="M28 168 C 180 52, 340 196, 468 92 C 540 34, 584 30, 606 34" fill="none" pathLength={100} />
          <circle cx="28" cy="168" r="6" className={styles.routeDot} />
        </svg>
        <span className={styles.pin} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
            <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
          </svg>
        </span>
        <span className={styles.brandTag} aria-hidden="true">
          <strong>JJ</strong> Jacket Junction
        </span>
        <div className={styles.parcel}>
          <Image
            src="/images/order/closed-parcel.webp"
            alt="Closed kraft delivery parcel with black tape — packaging illustration"
            fill
            sizes="(max-width: 767px) 86vw, 560px"
            className={styles.parcelImg}
          />
        </div>
      </div>
      <dl className={styles.deliveryFacts}>
        <div>
          <dt>Island-wide delivery</dt>
          <dd>Sri Lanka</dd>
        </div>
        <div>
          <dt>Delivery charge</dt>
          <dd>Rs. 400</dd>
        </div>
        <div>
          <dt>Estimated delivery</dt>
          <dd>3 days</dd>
        </div>
      </dl>
      <p className={styles.stageNote}>Packaging illustration.</p>
    </div>
  );
}

/* Step 04 — example order summary receipt */
export function PaymentVisual() {
  return (
    <div className={styles.payment}>
      <div className={styles.receipt} role="img" aria-label="Example order summary for one jacket: Premium Rider Jacket Rs. 2,950, delivery Rs. 400, total at your door Rs. 3,350, Cash on Delivery, no advance payment required">
        <div className={styles.receiptHead} aria-hidden="true">
          <p className={styles.receiptBrand}>JACKET JUNCTION</p>
          <p className={styles.receiptSub}>Example Order Summary</p>
        </div>
        <div className={`${styles.receiptRow} ${styles.reveal1}`} aria-hidden="true">
          <span className={styles.receiptThumb}>
            <Image src="/images/products/olive-green-jacket/front-cutout.webp" alt="" fill sizes="64px" className={styles.jacketImg} />
          </span>
          <span className={styles.receiptItem}>
            Premium Rider Jacket
            <small>One jacket</small>
          </span>
          <strong>Rs. 2,950</strong>
        </div>
        <div className={`${styles.receiptRow} ${styles.receiptPlain} ${styles.reveal2}`} aria-hidden="true">
          <span className={styles.receiptItem}>Delivery</span>
          <strong>Rs. 400</strong>
        </div>
        <div className={`${styles.receiptTotal} ${styles.reveal3}`} aria-hidden="true">
          <span>Total at Your Door</span>
          <strong>Rs. 3,350</strong>
        </div>
        <p className={`${styles.codPill} ${styles.reveal4}`} aria-hidden="true">
          Cash on Delivery
        </p>
        <p className={`${styles.receiptNote} ${styles.reveal4}`} aria-hidden="true">
          No advance payment required.
        </p>
      </div>
    </div>
  );
}
