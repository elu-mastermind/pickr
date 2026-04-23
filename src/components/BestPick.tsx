"use client";

import type { ProductAnalysis } from "@/lib/types";
import TrustScore from "./TrustScore";

interface BestPickProps {
  product: ProductAnalysis;
  justification: string;
}

export default function BestPick({ product, justification }: BestPickProps) {
  return (
    <div className="relative rounded-2xl border border-[var(--gold)]/20 bg-[var(--surface)] overflow-hidden group hover:border-[var(--gold)]/30 transition-colors duration-500">
      {/* Ambient glow */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-[var(--gold)]/[0.04] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-[var(--gold)]/[0.02] rounded-full blur-[80px] pointer-events-none" />

      <div className="relative p-8 sm:p-10 flex flex-col gap-7">
        {/* Badge */}
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded-full bg-[var(--gold-dim)] border border-[var(--gold)]/20">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--gold)] font-semibold">
              ★ Best Pick
            </span>
          </div>
          <div className="flex-1 h-[1px] bg-[var(--border)]" />
          <span className="text-[10px] text-zinc-600 uppercase tracking-[0.1em]">
            Editor's choice
          </span>
        </div>

        {/* Product Info */}
        <div className="flex items-start justify-between gap-6">
          <div className="flex-1">
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {product.name}
            </h3>
            <p className="text-sm text-zinc-500 mt-2 font-light">{product.tagline}</p>
          </div>
          <TrustScore score={product.trustScore} size="lg" />
        </div>

        {/* Justification */}
        <div className="rounded-xl bg-white/[0.02] border border-[var(--border)] p-5">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[var(--gold-dim)] border border-[var(--gold)]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed">
              <span className="text-[var(--gold)] font-medium">Why this wins: </span>
              {justification}
            </p>
          </div>
        </div>

        {/* Quick pros tags */}
        <div className="flex flex-wrap gap-2">
          {product.pros.map((p, i) => (
            <span
              key={i}
              className="px-3.5 py-1.5 rounded-full text-[11px] bg-[var(--gold-dim)] text-[var(--gold)]/80 border border-[var(--gold)]/10 font-light"
            >
              {p}
            </span>
          ))}
        </div>

        {/* Warning */}
        <div className="rounded-xl bg-[var(--gold-dim)] border border-[var(--gold)]/10 p-4 flex items-start gap-3">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-shrink-0">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="12" y1="9" x2="12" y2="13" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="12" y1="17" x2="12.01" y2="17" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <div>
            <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--gold)] font-semibold mb-1">
              Hidden Warning
            </p>
            <p className="text-xs text-zinc-400 leading-relaxed">{product.hiddenWarning}</p>
          </div>
        </div>

        {/* CTA */}
        <a
          href={product.buyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center rounded-xl bg-[var(--gold)] hover:bg-[var(--gold-light)] text-black font-semibold py-4 text-xs uppercase tracking-[0.15em] transition-all duration-300 hover:shadow-[0_0_40px_rgba(201,168,76,0.25)]"
        >
          Check Price on Amazon →
        </a>
      </div>
    </div>
  );
}
