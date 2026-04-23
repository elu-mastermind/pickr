export default function Loading() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center min-h-[500px] gap-6">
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
      <p className="text-sm text-zinc-600 animate-pulse">Loading results…</p>
    </div>
  );
}
