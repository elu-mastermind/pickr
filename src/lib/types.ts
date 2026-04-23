export interface ProductMetadata {
  source?: string;
  price?: string;
  rating?: number;
  reviews?: number;
  thumbnail?: string;
}

export interface ProductAnalysis {
  name: string;
  tagline: string;
  reason: string;
  pros: string[];
  cons: string[];
  hiddenWarning: string;
  notForYouIf: string;
  trustScore: number;
  buyLink: string;
  metadata?: ProductMetadata; // Optional metadata for live results
}

export interface SearchResult {
  query: string;
  products: ProductAnalysis[];
  bestPick: {
    product: ProductAnalysis;
    justification: string;
  };
}

export interface LiveSearchResult extends SearchResult {
  isLive?: boolean; // true if fetched from live API, false if generated
  resultCount?: number; // total number of results found
}
