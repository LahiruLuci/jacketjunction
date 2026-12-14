export default function LoadingScreen({ label = "Loading jackets" }: { label?: string }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0d0d0d] px-6 text-center text-[#f5f1e8]" role="status" aria-label={label}>
      <div className="relative flex h-24 w-24 items-center justify-center">
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-[#c9a24b]/25 border-t-[#e6c87e]" />
        <span className="flex h-14 w-14 animate-pulse items-center justify-center rounded-2xl bg-[linear-gradient(145deg,#e6c87e,#c9a24b)] font-[family-name:var(--font-archivo)] font-black text-[#14120e]">JJ</span>
      </div>
      <p className="mt-6 font-[family-name:var(--font-archivo)] text-xl font-black uppercase tracking-wide">{label}<span className="animate-pulse">…</span></p>
      <p className="mt-2 text-sm text-[#c9c2b4]">One moment bro, getting your jackets ready.</p>
      <div className="mt-8 grid w-full max-w-3xl gap-4 sm:grid-cols-3" aria-hidden>
        {[0, 1, 2].map((i) => (
          <div key={i} className="animate-pulse rounded-3xl bg-white/10 p-4" style={{ animationDelay: `${i * 150}ms` }}>
            <div className="aspect-square rounded-2xl bg-white/10" />
            <div className="mt-4 h-4 rounded bg-white/15" />
            <div className="mt-2 h-4 w-2/3 rounded bg-white/10" />
          </div>
        ))}
      </div>
    </main>
  );
}
