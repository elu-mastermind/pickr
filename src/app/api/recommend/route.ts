import { NextResponse } from "next/server";
import { searchProductsLive, getSearchSuggestions } from "@/lib/live-search";
import type { LiveSearchResult } from "@/lib/types";

/**
 * POST /api/recommend
 * Body: { query: string }
 * Returns a LiveSearchResult with live product results from Google Shopping.
 * Falls back to intelligent query-based generation if no API key configured.
 */
export async function POST(req: Request) {
  try {
    const { query } = await req.json();
    if (!query || typeof query !== "string" || query.trim().length < 2) {
      return NextResponse.json(
        { error: "Query must be at least 2 characters." },
        { status: 400 }
      );
    }

    const result = await searchProductsLive(query.trim());

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * GET /api/recommend?q=query
 * Returns autocomplete suggestions
 */
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("q") || "";
    
    if (query.length < 2) {
      return NextResponse.json({ suggestions: [] });
    }

    const suggestions = await getSearchSuggestions(query);
    return NextResponse.json({ suggestions });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
