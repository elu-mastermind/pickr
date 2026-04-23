"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import type { LiveSearchResult } from "@/lib/types";
import ProductCard from "@/components/ProductCard";
import BestPick from "@/components/BestPick";

function ResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get("q") || "";
  const [result, setResult] = useState<LiveSearchResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cached = sessionStorage.getItem("truth-results");
    if (cached) {
      try {
        const data = JSON.parse(cached) as LiveSearchResult;
        if (data.query === query) {
          setResult(data);
          setLoading(false);
          return;
        }
      } catch { /* ignore */ }
    }
    fetch("/api/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    })
      .then((r) => r.json())
      .then((data) => {
        setResult(data);
        sessionStorage.setItem("truth-results", JSON.stringify(data));
      })
      .catch(() => {
        if (cached) setResult(JSON.parse(cached));
      })
      .finally(() => setLoading(false));
  }, [query]);

  return (
    <div className="flex flex-col flex-1 relative">
      {/* Nav */}
      <header className="relative z-50 border-b border-[var(--border)] px-6 sm:px-10 py-5 flex items-center justify-between backdrop-blur-xl bg-[#0a0a0a]/80 animate-slide-down">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-3 text-sm text-zinc-500 hover:text-[var(--gold)] transition-colors group"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-0.5 transition-transform">
            <path d="M19 12H5"/>
            <path d="M12 19l-7-7 7-7"/>
          </svg>
          <span className="text-xs uppercase tracking-[0.15em]">Back</span>
        </button>
        <div className="flex items-center gap-2">
          {result?.isLive && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[9px] uppercase tracking-wider text-green-400">Live</span>
            </span>
          )}
          <div className="w-1.5 h-1.5 rounded-full bg-[var(--gold)]/60" />
          <span className="text-xs text-zinc-600 uppercase tracking-[0.1em]">
            {query}
          </span>
          {result?.resultCount && (
            <span className="text-[10px] text-zinc-700">
              ({result.resultCount} results)
            </span>
          )}
        </div>
      </header>

      <main className="relative z-10 flex flex-col flex-1 max-w-7xl w-full mx-auto px-6 sm:px-10 py-12 sm:py-16 gap-16">
        {loading || !result ? (
          <div className="flex flex-col items-center justify-center flex-1 gap-6 min-h-[500px]">
            <div className="w-12 h-12 rounded-full border border-[var(--gold)]/20 flex items-center justify-center">
              <svg
                className="animate-spin h-5 w-5 text-[var(--gold)]"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
            </div>
            <p className="text-sm text-zinc-600 animate-pulse">
              Analyzing real user sentiment…
            </p>
          </div>
        ) : (
          <>
            {/* Section header */}
            <div className="flex flex-col gap-2 animate-fade-in-up">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono text-[var(--gold)]/60 uppercase tracking-[0.2em]">
                  The Verdict
                </span>
                {result.isLive ? (
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-[var(--gold)]/10 text-[var(--gold)] border border-[var(--gold)]/20">
                    Live Results
                  </span>
                ) : (
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-500 border border-zinc-700">
                    Smart Recommendations
                  </span>
                )}
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Best product for <span className="gold-shimmer">you</span>
              </h2>
            </div>

            {/* Best Pick */}
            <section className="animate-fade-in-up delay-100">
              <BestPick
                product={result.bestPick.product}
                justification={result.bestPick.justification}
              />
            </section>

            {/* Divider */}
            <div className="flex items-center gap-4 animate-fade-in-up delay-200">
              <div className="flex-1 h-[1px] bg-[var(--border)]" />
              <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.2em]">
                All Options ({result.products.length})
              </span>
              <div className="flex-1 h-[1px] bg-[var(--border)]" />
            </div>

            {/* All Products */}
            <section className="animate-fade-in-up delay-300">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {result.products.map((p, i) => (
                  <ProductCard key={p.name} product={p} index={i} />
                ))}
              </div>
            </section>

            {/* Feedback */}
            <section className="text-center py-8 border-t border-[var(--border)] animate-fade-in-up delay-500">
              <p className="text-xs text-zinc-600 uppercase tracking-[0.15em] mb-3">
                Was this helpful?
              </p>
              <div className="flex items-center justify-center gap-4">
                <button className="px-5 py-2 rounded-full text-xs bg-[var(--surface)] border border-[var(--border)] text-zinc-400 hover:text-[var(--gold)] hover:border-[var(--gold)]/20 transition-all duration-300">
                  Yes, very
                </button>
                <button className="px-5 py-2 rounded-full text-xs bg-[var(--surface)] border border-[var(--border)] text-zinc-500 hover:text-zinc-300 hover:border-[var(--border-hover)] transition-all duration-300">
                  Could be better
                </button>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[var(--border)] px-6 sm:px-10 py-6 flex items-center justify-between">
        <p className="text-[10px] text-zinc-700 uppercase tracking-[0.15em]">
          Truth Engine
        </p>
        <p className="text-[10px] text-zinc-700 tracking-wide">
          We don't help you buy more — we help you buy right.
        </p>
      </footer>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={null}>
      <ResultsContent />
    </Suspense>
  );
}
