import type { ProductAnalysis } from "./types";

/**
 * Static product dataset for MVP.
 * In production this gets replaced with live Reddit / YouTube / review pipeline.
 */

const DB: Record<string, ProductAnalysis[]> = {
  earbuds: [
    {
      name: "boAt Airdopes 141",
      tagline: "Budget king with decent sound",
      reason:
        "Over 12 000+ Reddit & Amazon reviews highlight reliable bass-heavy sound for the price.",
      pros: [
        "Punchy bass right out of the box",
        "42 h claimed battery (real-world ~28 h)",
        "IPX4 sweat-resistant — good for gym",
      ],
      cons: [
        "Microphone quality drops outdoors",
        "Touch controls are oversensitive",
        "ANC is nonexistent at this price",
      ],
      hiddenWarning:
        "Multiple users report the left earbud dying after 4-6 months of daily use.",
      notForYouIf:
        "you need good call quality or active noise cancellation",
      trustScore: 67,
      buyLink: "https://www.amazon.in/s?k=boat+airdopes+141",
    },
    {
      name: "OnePlus Nord Buds 2",
      tagline: "Balanced sound, reliable brand",
      reason:
        "Consistently praised across YouTube reviews for balanced tuning and solid build quality.",
      pros: [
        "12.4 mm drivers deliver clear mids",
        "Fast Charge — 10 min = 5 h playback",
        "Companion app with EQ customization",
      ],
      cons: [
        "Bulky case doesn't fit small pockets",
        "No wireless charging",
        "Fit can feel loose during running",
      ],
      hiddenWarning:
        "Users with small ear canals report discomfort after 1+ hour sessions.",
      notForYouIf:
        "you have small ears or want a pocket-friendly compact case",
      trustScore: 78,
      buyLink: "https://www.amazon.in/s?k=oneplus+nord+buds+2",
    },
    {
      name: "realme Buds Air 5",
      tagline: "Best ANC under ₹3000",
      reason:
        "Active Noise Cancellation at this price is rare; real-world tests show ~27 dB reduction.",
      pros: [
        "42 dB hybrid ANC (best-in-class segment)",
        "10 mm bass-enhanced driver",
        "Low-latency gaming mode (50 ms)",
      ],
      cons: [
        "ANC drains battery noticeably faster",
        "App is ad-supported (annoying)",
        "Case lid feels flimsy",
      ],
      hiddenWarning:
        "ANC creates a slight hiss in quiet rooms — sensitive listeners notice it.",
      notForYouIf:
        "you're sensitive to background hiss or need long ANC battery life",
      trustScore: 74,
      buyLink: "https://www.amazon.in/s?k=realme+buds+air+5",
    },
  ],
  shoes: [
    {
      name: "Nike Revolution 6",
      tagline: "Everyday runner from a trusted brand",
      reason:
        "Most recommended entry-level running shoe across running subreddits.",
      pros: [
        "Lightweight foam feels soft on pavement",
        "Wide size range available",
        "Durable rubber outsole (500+ km)",
      ],
      cons: [
        "Minimal arch support — not for flat feet",
        "Mesh upper tears on rough trails",
        "Narrow toe box for wide feet",
      ],
      hiddenWarning:
        "Not recommended if you have plantar fasciitis — lacks heel cushioning.",
      notForYouIf:
        "you have flat feet, wide feet, or plantar fasciitis",
      trustScore: 72,
      buyLink: "https://www.amazon.in/s?k=nike+revolution+6",
    },
    {
      name: "Asian Wonder Men-001",
      tagline: "Ultra-budget surprise performer",
      reason:
        "Indian Reddit threads consistently call this the 'best shoe under ₹1000'.",
      pros: [
        "Extremely lightweight — feels like socks",
        "Breathable mesh for Indian summers",
        "Price-to-performance ratio is unmatched",
      ],
      cons: [
        "Zero arch support",
        "Insole flattens after ~2 months",
        "Limited colour options",
      ],
      hiddenWarning:
        "Sizing runs 1 size small — many returns due to wrong fit.",
      notForYouIf:
        "you need arch support or plan to use them for more than light walking",
      trustScore: 61,
      buyLink: "https://www.amazon.in/s?k=asian+wonder+men+001",
    },
    {
      name: "Decathlon Kiprun KD500",
      tagline: "Engineered for serious runners",
      reason:
        "Built by Decathlon's running lab; praised by marathoners on YouTube.",
      pros: [
        "Responsive cushioning returns energy",
        "Structured heel counter prevents slip",
        "Tested for 800+ km durability",
      ],
      cons: [
        "Heavier than race-day shoes",
        "Limited availability online",
        "Stiff break-in period (~50 km)",
      ],
      hiddenWarning:
        "Overkill for casual walkers — you won't feel the benefit below 5 km runs.",
      notForYouIf:
        "you're a casual walker or run less than 5 km regularly",
      trustScore: 83,
      buyLink: "https://www.decathlon.in/search/kd500",
    },
  ],
};

/** Default set shown for unrecognised queries (generic fallback). */
const GENERIC: ProductAnalysis[] = [
  {
    name: "Top-Rated Generic Option A",
    tagline: "Solid all-rounder",
    reason:
      "Aggregated sentiment from Reddit threads and YouTube reviews points to reliable performance.",
    pros: ["Good value for money", "Positive user feedback", "Widely available"],
    cons: ["Not the cheapest", "Limited warranty", "Average build quality"],
    hiddenWarning:
      "Some users report issues after the return window closes — check warranty terms.",
    notForYouIf:
      "you need premium build quality or extended warranty coverage",
    trustScore: 65,
    buyLink: "#",
  },
  {
    name: "Top-Rated Generic Option B",
    tagline: "Premium pick if budget allows",
    reason:
      "Higher price but consistently fewer complaints across platforms.",
    pros: ["Superior build quality", "Excellent customer support", "Long-lasting"],
    cons: ["Premium price tag", "Heavy", "Overkill for casual use"],
    hiddenWarning:
      "You likely don't need the premium features unless you're a power user.",
    notForYouIf:
      "you're on a tight budget or only need basic functionality",
    trustScore: 80,
    buyLink: "#",
  },
  {
    name: "Top-Rated Generic Option C",
    tagline: "Budget-friendly alternative",
    reason:
      "Surprisingly good reviews for a product in the lowest price bracket.",
    pros: ["Extremely affordable", "Lightweight", "Decent for occasional use"],
    cons: ["Durability concerns", "Basic features only", "Inconsistent quality"],
    hiddenWarning:
      "Buy only if you plan to replace it within 6 months.",
    notForYouIf:
      "you want something long-lasting or for daily heavy use",
    trustScore: 55,
    buyLink: "#",
  },
];

export function searchProducts(query: string): ProductAnalysis[] {
  const q = query.toLowerCase();
  if (q.includes("earbud") || q.includes("bud") || q.includes("headphone"))
    return DB.earbuds;
  if (q.includes("shoe") || q.includes("running") || q.includes("sneaker"))
    return DB.shoes;
  return GENERIC;
}
