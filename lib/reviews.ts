import { unstable_cache } from "next/cache";

export type ReviewItem = {
  author: string;
  authorMeta: string;
  authorPhoto?: string;
  rating: number;
  text: string;
  relativeTime: string;
  sourceUrl: string;
};

export type ReviewSnapshot = {
  rating: number;
  reviewCount: number;
  googleMapsUrl: string;
  lastUpdated: string;
  featuredReviews: ReviewItem[];
  source: "live" | "fallback";
};

const fallbackSnapshot: ReviewSnapshot = {
  rating: 5,
  reviewCount: 98,
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Smile%20Hub%20Premium%20Dental%20Care%2C%20Kandy",
  lastUpdated: new Date().toISOString(),
  source: "fallback",
  featuredReviews: [
    {
      author: "Upekha Atupola",
      authorMeta: "Local Guide",
      rating: 5,
      relativeTime: "",
      text:
        "We recently booked an appointment and were blown away by how smoothly everything ran. The explanations were clear, the care felt premium, and the visit was genuinely comfortable from start to finish.",
      sourceUrl:
        "https://www.google.com/maps/search/?api=1&query=Smile%20Hub%20Premium%20Dental%20Care%2C%20Kandy"
    }
  ]
};

type GooglePlace = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: Array<{
    authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
    rating?: number;
    relativePublishTimeDescription?: string;
    googleMapsUri?: string;
    text?: { text?: string };
  }>;
};

const REFRESH_SECONDS = 6 * 60 * 60;

/** Throws when Google fails, so the cache keeps the last good answer instead of storing a failure. */
async function fetchLiveReviewSnapshot(): Promise<ReviewSnapshot> {
  const response = await fetch(`https://places.googleapis.com/v1/places/${process.env.GOOGLE_PLACE_ID}`, {
    headers: {
      "X-Goog-Api-Key": process.env.GOOGLE_PLACES_API_KEY ?? "",
      "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews"
    },
    cache: "no-store"
  });
  if (!response.ok) throw new Error(`Google reviews request failed: ${response.status}`);

  const place = (await response.json()) as GooglePlace;
  const reviews = (place.reviews ?? [])
    .filter((r) => r.text?.text?.trim() && r.rating)
    .map((r) => ({
      author: r.authorAttribution?.displayName || "Google user",
      authorMeta: "Google review",
      authorPhoto: r.authorAttribution?.photoUri,
      rating: r.rating as number,
      relativeTime: r.relativePublishTimeDescription ?? "",
      text: r.text?.text?.trim() ?? "",
      sourceUrl: r.googleMapsUri || r.authorAttribution?.uri || place.googleMapsUri || fallbackSnapshot.googleMapsUrl
    }));

  return {
    rating: place.rating ?? fallbackSnapshot.rating,
    reviewCount: place.userRatingCount ?? fallbackSnapshot.reviewCount,
    googleMapsUrl: place.googleMapsUri ?? fallbackSnapshot.googleMapsUrl,
    featuredReviews: reviews.length ? reviews : fallbackSnapshot.featuredReviews,
    lastUpdated: new Date().toISOString(),
    source: "live"
  };
}

const getCachedLiveSnapshot = unstable_cache(fetchLiveReviewSnapshot, ["reviews_v6"], { revalidate: REFRESH_SECONDS });

export async function getReviewSnapshot(): Promise<ReviewSnapshot> {
  if (!process.env.GOOGLE_PLACES_API_KEY || !process.env.GOOGLE_PLACE_ID) return fallbackSnapshot;
  try {
    return await getCachedLiveSnapshot();
  } catch (error) {
    // Visible in the Vercel logs, so a rejected key is not mistaken for a missing one.
    console.error(error instanceof Error ? error.message : "Google reviews request failed");
    return fallbackSnapshot;
  }
}
