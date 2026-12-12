// ============================================================
// SITE PHOTOGRAPHY — the single place where every photo lives.
//
// The originals were recovered from the legacy static site and now live in
// `public/images/` (optimized, max 2000 px, JPEG q82). Components never
// hardcode image URLs: they read them from here.
//
// Photo plan (orientation matched to its block):
// - Horizontal photos: hero slides, landscape banner, wide highlights.
// - Vertical photos: intro, tall highlights, journey.
// ============================================================

export const images = {
  heroSalar: "/images/hero-salar.jpg",
  heroRoadVolcanoes: "/images/hero-road-volcanoes.jpg",
  saltMirrorGroup: "/images/salt-mirror-group.jpg",
  flamingosLagoon: "/images/flamingos-lagoon.jpg",
  llamaHerdSalar: "/images/llama-herd-salar.jpg",
  truckSaltFlat: "/images/truck-salt-flat.jpg",
  lagoonMirrorPortrait: "/images/lagoon-mirror.jpg",
  travelersTruck: "/images/final-salar.jpg",
  llamaBreakfast: "/images/llama-breakfast.jpg",
  feedingLlamas: "/images/feeding-llamas.jpg",
  logo: "/images/lonko-hostel-logo.png",
} as const;
