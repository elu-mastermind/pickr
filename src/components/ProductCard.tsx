"use client";

import type { ProductAnalysis } from "@/lib/types";
import TrustScore from "./TrustScore";

interface ProductCardProps {
  product: ProductAnalysis;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const meta = product.metadata;
  
  return (
    <div
      className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 flex flex-col gap-5 transition-all duration-500 hover:border-[var(--border-hover)] hover:bg-[var(--surface-elevated)] hover:-translate-y-1 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]"
      style={{ animationDelay: `${(index + 3) * 100}ms` }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-mono text-[var(--gold)]/50">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex-1 h-[1px] bg-[var(--border)]" />
            {meta?.source && (
              <span className="text-[9px] uppercase tracking-wider text-zinc-600 bg-[var(--surface-elevated)] px-2 py-0.5 rounded-full">
                {meta.source}
              </span>
            )}
          </div>
          <h3 className="text-lg font-semibold text-white group-hover:text-[var(--gold)] transition-colors duration-300">
            {product.name}
          </h3>
          <p className="text-xs text-zinc-600 mt-1 font-light">{product.tagline}</p>
          
          {/* Live metadata badges */}
          {(meta?.price || meta?.rating) && (
            <div className="flex items-center gap-3 mt-3 flex-wrap">
              {meta.price && (
                <span className="text-base font-bold text-[var(--gold)]">
                  {meta.price}
                </span>
              )}
              {meta.rating && (
                <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-yellow-500">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  <span className="font-medium text-zinc-300">{meta.rating}</span>
                  {meta.reviews && (
                    <span className="text-zinc-600">
                      ({meta.reviews > 1000 ? `${(meta.reviews / 1000).toFixed(1)}k` : meta.reviews} reviews)
                    </span>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
        <TrustScore score={product.trustScore} />
      </div>

      {/* Reason */}
      <p className="text-sm text-zinc-500 leading-relaxed border-l border-[var(--gold)]/20 pl-3">
        {product.reason}
      </p>

      {/* Pros */}
      <div>
        <h4 className="text-[10px] uppercase tracking-[0.2em] text-[var(--trust-high)] font-semibold mb-3">
          Strengths
        </h4>
        <ul className="space-y-2">
          {product.pros.map((p, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-400">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-shrink-0">
                <path d="M20 6L9 17l-5-5" stroke="var(--trust-high)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {p}
            </li>
          ))}
        </ul>
      </div>

      {/* Cons */}
      <div>
        <h4 className="text-[10px] uppercase tracking-[0.2em] text-zinc-600 font-semibold mb-3">
          Weaknesses
        </h4>
        <ul className="space-y-2">
          {product.cons.map((c, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-500">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-shrink-0">
                <path d="M18 6L6 18M6 6l12 12" stroke="var(--trust-low)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {c}
            </li>
          ))}
        </ul>
      </div>

      {/* Hidden Warning */}
      <div className="rounded-xl bg-[var(--gold-dim)] border border-[var(--gold)]/10 p-3.5">
        <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--gold)] font-semibold mb-1">
          Hidden Warning
        </p>
        <p className="text-xs text-zinc-400 leading-relaxed">{product.hiddenWarning}</p>
      </div>

      {/* Not For You If */}
      <div className="rounded-xl bg-red-500/[0.06] border border-red-500/10 p-3.5">
        <p className="text-[10px] uppercase tracking-[0.15em] text-red-400/80 font-semibold mb-1">
          Not for you if…
        </p>
        <p className="text-xs text-zinc-500 leading-relaxed">{product.notForYouIf}</p>
      </div>

      {/* CTA */}
      <a
        href={product.buyLink}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto block w-full text-center rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--gold)] hover:border-[var(--gold)] hover:text-black text-zinc-400 font-medium py-3 text-xs uppercase tracking-[0.1em] transition-all duration-300"
      >
        Check Price →
      </a>
    </div>
  );
}
