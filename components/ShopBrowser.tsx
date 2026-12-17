"use client";

import { useMemo, useState } from "react";
import { ProductCards, type Card } from "@/components/ShopSection";

const PAGE_SIZE = 12;
type Sort = "featured" | "new" | "price-low" | "price-high" | "name";

const control = "w-full rounded-full border border-black/15 bg-white px-4 py-3 font-bold outline-none focus:border-[#c6a15b]";

export default function ShopBrowser({ cards }: { cards: Card[] }) {
  const [query, setQuery] = useState("");
  const [colour, setColour] = useState("all");
  const [sort, setSort] = useState<Sort>("featured");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const colours = useMemo(
    () => [...new Set(cards.map((c) => c.colour).filter(Boolean))].sort((a, b) => a.localeCompare(b)),
    [cards],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = cards.filter((card) => {
      if (colour !== "all" && card.colour !== colour) return false;
      if (!q) return true;
      return `${card.colour} ${card.name}`.toLowerCase().includes(q);
    });
    const sorted = [...list];
    if (sort === "new") sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (sort === "price-low") sorted.sort((a, b) => a.priceLkr - b.priceLkr);
    if (sort === "price-high") sorted.sort((a, b) => b.priceLkr - a.priceLkr);
    if (sort === "name") sorted.sort((a, b) => `${a.colour} ${a.name}`.localeCompare(`${b.colour} ${b.name}`));
    return sorted;
  }, [cards, query, colour, sort]);

  function reset(next: () => void) {
    next();
    setVisible(PAGE_SIZE);
  }
  function clearAll() {
    setQuery("");
    setColour("all");
    setSort("featured");
    setVisible(PAGE_SIZE);
  }

  const shown = filtered.slice(0, visible);

  return (
    <div className="mt-10">
      <div className="grid gap-3 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:grid-cols-[1fr_auto_auto] sm:items-center">
        <label className="sr-only" htmlFor="shop-search">Search jackets</label>
        <input
          id="shop-search"
          type="search"
          value={query}
          onChange={(e) => reset(() => setQuery(e.target.value))}
          placeholder="Search colour or jacket…"
          className={control}
        />
        <label className="sr-only" htmlFor="shop-colour">Filter by colour</label>
        <select id="shop-colour" value={colour} onChange={(e) => reset(() => setColour(e.target.value))} className={`${control} sm:w-52`}>
          <option value="all">All colours</option>
          {colours.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <label className="sr-only" htmlFor="shop-sort">Sort jackets</label>
        <select id="shop-sort" value={sort} onChange={(e) => reset(() => setSort(e.target.value as Sort))} className={`${control} sm:w-52`}>
          <option value="featured">Sort: Featured</option>
          <option value="new">Sort: Newest first</option>
          <option value="price-low">Sort: Price low to high</option>
          <option value="price-high">Sort: Price high to low</option>
          <option value="name">Sort: Name A–Z</option>
        </select>
      </div>

      <p className="mt-5 text-sm font-black uppercase tracking-wider text-black/55" role="status">
        Showing {shown.length} of {filtered.length} {filtered.length === 1 ? "jacket" : "jackets"}
        {filtered.length !== cards.length ? ` (from ${cards.length} total)` : ""}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-black/5">
          <p className="font-[family-name:var(--font-archivo)] text-2xl font-black uppercase">No jacket found</p>
          <p className="mx-auto mt-2 max-w-sm font-semibold text-black/60">
            No jacket matches that search. Try another colour, or clear the filters to see every jacket.
          </p>
          <button onClick={clearAll} className="mt-6 rounded-full bg-black px-7 py-3.5 font-black uppercase text-white transition hover:bg-[#c6a15b] hover:text-black">
            Clear search &amp; filters
          </button>
        </div>
      ) : (
        <>
          <div className="mt-5">
            <ProductCards cards={shown} dense />
          </div>
          {visible < filtered.length && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="rounded-full bg-black px-9 py-4 font-[family-name:var(--font-archivo)] font-black uppercase text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#c6a15b] hover:text-black"
              >
                Load more jackets
              </button>
              <p className="mt-3 text-sm font-bold text-black/55">
                {filtered.length - visible} more {filtered.length - visible === 1 ? "jacket" : "jackets"} to see
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
