"use client";

import { useState, FormEvent, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [typing, setTyping] = useState(false);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  // Fetch suggestions as user types
  useEffect(() => {
    if (query.length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    setTyping(true);
    
    // Debounce API calls
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/recommend?q=${encodeURIComponent(query)}`);
        if (res.ok) {
          const data = await res.json();
          setSuggestions(data.suggestions || []);
          setShowSuggestions(true);
        }
      } catch {
        // Ignore errors
      }
      setTyping(false);
    }, 300);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [query]);

  const handleSelectSuggestion = (suggestion: string) => {
    setQuery(suggestion);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setShowSuggestions(false);
    setLoading(true);
    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      sessionStorage.setItem("truth-results", JSON.stringify(data));
      router.push(`/results?q=${encodeURIComponent(query)}`);
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Close suggestions on outside click
  useEffect(() => {
    const handleClickOutside = () => {
      setShowSuggestions(false);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col flex-1 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[var(--gold)]/[0.03] rounded-full blur-[160px] pointer-events-none animate-[pulseGlow_6s_ease-in-out_infinite]" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />

      <div className="relative z-10 flex flex-col flex-1 items-center justify-center px-6">
        <div className="max-w-3xl w-full flex flex-col items-center gap-12">

          {/* Brand */}
          <div className="flex flex-col items-center gap-6 animate-fade-in-up">
            {/* Shield icon */}
            <div className="w-16 h-16 rounded-full border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <path d="M9 12l2 2 4-4"/>
              </svg>
            </div>

            {/* Title */}
            <div className="flex flex-col items-center gap-3">
              <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-center leading-[0.95]">
                <span className="text-white">Truth</span>{" "}
                <span className="gold-shimmer">Engine</span>
              </h1>
              <div className="w-12 h-[1px] bg-[var(--gold)]/30" />
            </div>

            {/* Subtitle */}
            <p className="text-zinc-500 text-center text-base sm:text-lg max-w-md leading-relaxed font-light">
              We don't help you buy more.
              <br />
              <span className="text-zinc-400">We help you buy right.</span>
            </p>
          </div>

          {/* Search */}
          <form onSubmit={handleSubmit} className="w-full max-w-xl animate-fade-in-up delay-200">
            <div className="relative group" onClick={(e) => e.stopPropagation()}>
              <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-[var(--gold)]/20 via-transparent to-[var(--gold)]/20 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-500" />
              <div className="relative flex items-center bg-[var(--surface)] border border-[var(--border)] rounded-2xl overflow-hidden group-hover:border-[var(--border-hover)] group-focus-within:border-[var(--gold)]/30 transition-colors duration-300">
                <svg className="ml-5 text-zinc-600 flex-shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="M21 21l-4.35-4.35"/>
                </svg>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                  placeholder="What are you looking to buy?"
                  className="flex-1 bg-transparent px-4 py-4.5 text-base placeholder-zinc-600 focus:outline-none"
                  autoFocus
                  disabled={loading}
                />
                <button
                  type="submit"
                  disabled={loading || !query.trim()}
                  className="mr-2 px-6 py-2.5 rounded-xl bg-[var(--gold)] hover:bg-[var(--gold-light)] disabled:opacity-30 disabled:cursor-not-allowed text-black text-sm font-semibold transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.3)]"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <Spinner />
                    </span>
                  ) : (
                    "Reveal Truth"
                  )}
                </button>
              </div>

              {/* Autocomplete Suggestions */}
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-[var(--surface)] border border-[var(--border)] rounded-xl shadow-2xl overflow-hidden z-50 animate-fade-in-up">
                  {suggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectSuggestion(suggestion)}
                      className="w-full px-5 py-3.5 text-left text-sm text-zinc-300 hover:bg-[var(--surface-elevated)] hover:text-[var(--gold)] transition-colors flex items-center gap-3 border-b border-[var(--border)] last:border-b-0"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-600 flex-shrink-0">
                        <circle cx="11" cy="11" r="8"/>
                        <path d="M21 21l-4.35-4.35"/>
                      </svg>
                      <span className="truncate">{suggestion}</span>
                    </button>
                  ))}
                  {typing && (
                    <div className="px-5 py-3.5 text-sm text-zinc-600 flex items-center gap-3">
                      <svg className="animate-spin h-3.5 w-3.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"/>
                      </svg>
                      <span>Fetching suggestions...</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </form>

          {/* Example queries */}
          <div className="flex flex-wrap justify-center gap-2 animate-fade-in-up delay-300">
            <span className="text-xs text-zinc-600 mr-1 self-center">Try:</span>
            {["Best earbuds under 3000", "Shoes for running", "Phone under 20000", "Laptop for coding"].map((q) => (
              <button
                key={q}
                onClick={() => setQuery(q)}
                className="px-4 py-2 rounded-full text-xs bg-[var(--surface)] hover:bg-[var(--surface-elevated)] text-zinc-500 hover:text-[var(--gold)] transition-all duration-300 border border-[var(--border)] hover:border-[var(--gold)]/20"
              >
                {q}
              </button>
            ))}
          </div>

          {/* How it works */}
          <div className="w-full max-w-xl animate-fade-in-up delay-400">
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-[var(--border)]">
              {[
                { step: "01", title: "Search", desc: "Enter any product" },
                { step: "02", title: "Analyze", desc: "AI scans real reviews" },
                { step: "03", title: "Decide", desc: "Get truth-backed picks" },
              ].map((s) => (
                <div key={s.step} className="flex flex-col gap-2">
                  <span className="text-[10px] font-mono text-[var(--gold)]/60">{s.step}</span>
                  <span className="text-sm font-medium text-zinc-300">{s.title}</span>
                  <span className="text-xs text-zinc-600">{s.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom tagline */}
      <div className="relative z-10 text-center pb-8 animate-fade-in delay-600">
        <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-700">
          Truth-first · Not sales-first
        </p>
      </div>
    </div>
  );
}

function Spinner() {
  return (
    <svg
      className="animate-spin h-4 w-4"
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
  );
}
