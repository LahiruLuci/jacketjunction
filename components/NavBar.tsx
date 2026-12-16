"use client";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";

const links = [
  { label: "Shop", hash: "#shop" },
  { label: "Sizes", hash: "#sizes" },
  { label: "Delivery", hash: "#delivery" },
  { label: "Contact", hash: "#contact" },
];

export default function NavBar({ prefix = "", onCart }: { prefix?: string; onCart?: () => void }) {
  const cart = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Shop");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cartHref = cart.count > 0 ? "/checkout" : `${prefix}#shop`;

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 flex items-center gap-1.5 border-b border-[#f7f2e8]/10 border-t-[3px] border-t-[#c9a24b] bg-[linear-gradient(180deg,#211d16,#14120e)] px-3 text-[#f7f2e8] transition-all duration-500 sm:gap-2.5 sm:px-[22px] ${scrolled ? "h-[62px] shadow-[0_18px_38px_rgba(10,8,4,.35)]" : "h-[66px] md:h-[74px]"}`}>
        <a href={prefix || "#"} aria-label="Jacket Junction home" className="flex shrink-0 items-center gap-[7px] md:gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-[11px] bg-[linear-gradient(145deg,#e6c87e,#c9a24b)] font-[family-name:var(--font-archivo)] text-[12.5px] font-black text-[#14120e] shadow-[0_6px_16px_rgba(201,162,75,.4)] md:h-[38px] md:w-[38px] md:text-sm">JJ</span>
          <span className="leading-none">
            <span className="block font-[family-name:var(--font-archivo)] text-[11.5px] font-extrabold uppercase md:text-[15.5px]">Jacket<span className="text-[#e6c87e]">Junction</span></span>
            <span className="mt-1 block font-[family-name:var(--font-archivo)] text-[7px] font-bold uppercase tracking-[0.34em] opacity-75 md:text-[8.5px] md:tracking-[0.42em]">Sri Lanka</span>
          </span>
        </a>

        <nav className="ml-[26px] hidden items-center gap-0.5 lg:flex" aria-label="Main">
          {links.map((link) => (
            <a key={link.label} href={`${prefix}${link.hash}`} onClick={() => setActive(link.label)}
              className={`rounded-[10px] px-3 py-2 text-sm font-semibold transition hover:bg-[#f7f2e8]/10 ${active === link.label ? "bg-[#c9a24b]/15 text-[#e6c87e]" : ""}`}>{link.label}</a>
          ))}
          <a href="/design-your-jacket" className="rounded-[10px] px-3 py-2 text-sm font-semibold text-[#e6c87e] transition hover:bg-[#f7f2e8]/10">Design Your Jacket</a>
        </nav>

        <div className="flex-1" />

        <a href="https://wa.me/94776978554" aria-label="WhatsApp Jacket Junction"
          className="flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-[#1faa55]/65 bg-[#1faa55]/10 text-[13.5px] font-bold text-[#5fd68d] transition hover:bg-[#1faa55]/20 md:h-[42px] md:w-auto md:px-[15px]">
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z"/></svg>
          <span className="hidden md:inline">WhatsApp</span>
        </a>

        {onCart ? (
          <button type="button" onClick={onCart} aria-label={`Cart, ${cart.count} items`} className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#f7f2e8]/15 bg-[#f7f2e8]/10 transition hover:bg-[#f7f2e8]/20 md:h-11 md:w-11">
            <CartIcon />{cart.count > 0 && <Badge count={cart.count} />}
          </button>
        ) : (
          <a href={cartHref} aria-label={`Cart, ${cart.count} items`} className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#f7f2e8]/15 bg-[#f7f2e8]/10 transition hover:bg-[#f7f2e8]/20 md:h-11 md:w-11">
            <CartIcon />{cart.count > 0 && <Badge count={cart.count} />}
          </a>
        )}

        <a href={`${prefix}#shop`} className={`hidden h-11 shrink-0 items-center rounded-xl bg-[linear-gradient(145deg,#e6c87e,#c9a24b)] font-[family-name:var(--font-archivo)] text-sm font-extrabold text-[#14120e] shadow-[0_10px_22px_rgba(201,162,75,.35)] transition-all lg:flex ${scrolled ? "px-6" : "px-5"}`}>Order Now</a>

        <button type="button" onClick={() => setMenuOpen((open) => !open)} aria-label="Menu" aria-expanded={menuOpen}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#f7f2e8]/15 bg-[#f7f2e8]/10 lg:hidden">
          {menuOpen ? (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 7h16M4 12h10M4 17h16" /></svg>
          )}
        </button>
      </header>

      {menuOpen && (
        <div className="fixed inset-x-3 bottom-[92px] z-50 mx-auto max-w-[460px] rounded-3xl border border-[#f7f2e8]/15 bg-[#1c1913]/95 px-5 pb-[18px] pt-3 text-[#f7f2e8] shadow-[0_-18px_50px_rgba(5,4,2,.5)] backdrop-blur lg:hidden">
          {[
            { n: "01", label: "Delivery", hash: "#delivery" },
            { n: "02", label: "How to Order", hash: "#how-to-order" },
            { n: "03", label: "Contact", hash: "#contact" },
            { n: "04", label: "Design Your Jacket", hash: "", href: "/design-your-jacket" },
          ].map((item) => (
            <a key={item.label} href={"href" in item && item.href ? item.href : `${prefix}${item.hash}`} onClick={() => setMenuOpen(false)}
              className="flex items-center gap-4 border-b border-[#f7f2e8]/15 px-1 py-3 font-[family-name:var(--font-archivo)] text-[23px] font-extrabold">
              <span className="text-[11px] font-bold tracking-[0.15em] text-[#e6c87e]">{item.n}</span>{item.label}
              <span className="ml-auto text-[#e6c87e]">→</span>
            </a>
          ))}
          <div className="mt-4 flex gap-3">
            <a href="https://wa.me/94776978554" className="min-w-[130px] flex-1 rounded-[13px] bg-[#1faa55] py-3 text-center text-[13.5px] font-bold text-white">077 697 8554</a>
            <a href="https://wa.me/94783183454" className="min-w-[130px] flex-1 rounded-[13px] bg-[#1faa55] py-3 text-center text-[13.5px] font-bold text-white">078 318 3454</a>
          </div>
        </div>
      )}

      <nav aria-label="Mobile" className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-5 border-t border-[#f7f2e8]/15 bg-[#16130e]/95 px-1.5 pb-[calc(10px+env(safe-area-inset-bottom))] pt-2 text-[#b8ae99] backdrop-blur-[14px] lg:hidden">
        <BottomItem label="Shop" href={`${prefix}#shop`} active={active === "Shop"} onClick={() => setActive("Shop")} icon={<path d="M6 8h15l-1.5 9h-12zM6 8L5 3H2M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm9 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />} />
        <BottomItem label="Sizes" href={`${prefix}#sizes`} active={active === "Sizes"} onClick={() => setActive("Sizes")} icon={<path d="M3 17L17 3l4 4L7 21H3v-4Zm4-1l2 2m1-5 2 2m1-5 2 2" />} />
        <BottomItem label="Cart" href={cartHref} badge={cart.count} onClick={onCart} icon={<path d="M3 4h2l2.4 12.2a1.8 1.8 0 0 0 1.8 1.5h8.9a1.8 1.8 0 0 0 1.8-1.4L21 8H6m3 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm9 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />} />
        <BottomItem label="WhatsApp" href="https://wa.me/94776978554" icon={<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Zm-3.5 5.5c.2-.5.9-.5 1.1 0l.7 1.6c.1.3 0 .6-.2.8l-.5.5a6.5 6.5 0 0 0 2.9 2.9l.5-.5c.2-.2.5-.3.8-.2l1.6.7c.5.2.5.9 0 1.1-2.9 1.4-8.3-4-6.9-6.9Z" />} />
        <BottomItem label="Menu" active={menuOpen} onClick={() => setMenuOpen((open) => !open)} icon={<path d="M4 7h16M4 12h16M4 17h16" />} />
      </nav>
    </>
  );
}

function CartIcon() {
  return <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 4h2l2.4 12.2a1.8 1.8 0 0 0 1.8 1.5h8.9a1.8 1.8 0 0 0 1.8-1.4L21 8H6m3 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm9 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" /></svg>;
}

function Badge({ count }: { count: number }) {
  return <span key={count} className="absolute -right-[3px] -top-[3px] flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-[#e6c87e] px-1 font-[family-name:var(--font-archivo)] text-[11px] font-extrabold text-[#14120e]">{count}</span>;
}

function BottomItem({ label, href, active, badge, onClick, icon }: { label: string; href?: string; active?: boolean; badge?: number; onClick?: () => void; icon: React.ReactNode }) {
  const className = `relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl text-[10.5px] font-bold ${active ? "text-[#e6c87e]" : ""}`;
  const content = (
    <>
      {active && <span className="absolute -top-[9px] h-[3px] w-[26px] rounded-full bg-[#e6c87e]" />}
      <span className="relative">
        <svg viewBox="0 0 24 24" className="h-[21px] w-[21px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{icon}</svg>
        {badge ? <span className="absolute -right-3 top-0 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#e6c87e] px-1 text-[10px] font-extrabold text-[#14120e]">{badge}</span> : null}
      </span>
      {label}
    </>
  );
  return href && !onClick ? <a href={href} className={className}>{content}</a> : <button type="button" onClick={onClick} className={className}>{content}</button>;
}
