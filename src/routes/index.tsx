import { createFileRoute } from "@tanstack/react-router";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Intro } from "@/components/site/Intro";
import { Highlights } from "@/components/site/Highlights";
import { Journey } from "@/components/site/Journey";
import { Landscape } from "@/components/site/Landscape";
import { Pricing } from "@/components/site/Pricing";
import { Booking } from "@/components/site/Booking";
import { Tips } from "@/components/site/Tips";
import { Faq } from "@/components/site/Faq";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";
import { StickyBookBar } from "@/components/site/StickyBookBar";
import { SkipLink } from "@/components/site/SkipLink";
import { en } from "@/content/en";
import { absoluteUrl } from "@/content/site";

const TOUR_PRICE = en.pricing.price.replace(/[^\d.]/g, "");

/**
 * Schema.org data for search engines and AI crawlers.
 * Built from the same content file as the page, so price and FAQ never drift.
 */
function structuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristTrip",
        "@id": absoluteUrl("/#tour"),
        name: `${en.brand.name} — ${en.brand.tourName}`,
        description: en.footer.tagline,
        image: absoluteUrl("/og.jpg"),
        touristType: ["Nature lovers", "Photographers", "Small groups"],
        itinerary: {
          "@type": "ItemList",
          numberOfItems: en.journey.steps.length,
          itemListElement: en.journey.steps.map((step, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: step.title,
          })),
        },
        offers: {
          "@type": "Offer",
          price: TOUR_PRICE,
          priceCurrency: "PEN",
          availability: "https://schema.org/InStock",
          url: absoluteUrl("/#booking"),
        },
        provider: {
          "@type": "TravelAgency",
          name: "Lonko Hostal",
        },
      },
      {
        "@type": "FAQPage",
        "@id": absoluteUrl("/#faq"),
        mainEntity: en.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Salinas 4x4 Experience — 4x4 Tour to the Salinas Salt Lagoon from Arequipa",
      },
      {
        name: "description",
        content:
          "A 4x4 morning tour from Arequipa to the Laguna de Salinas: breakfast with llamas and alpacas, Andean flamingos and the Caccahuasi viewpoint. S/ 90 per person.",
      },
      {
        property: "og:title",
        content: "Salinas 4x4 Experience — 4x4 Tour to the Salinas Salt Lagoon from Arequipa",
      },
      {
        property: "og:description",
        content:
          "A 4x4 morning tour from Arequipa to the Laguna de Salinas: breakfast with llamas and alpacas, Andean flamingos and the Caccahuasi viewpoint. S/ 90 per person.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(structuredData()),
      },
    ],
  }),
  component: SalinasLanding,
});

function SalinasLanding() {
  return (
    <LanguageProvider>
      <SkipLink />
      <Header />
      <main id="main" className="pb-16 md:pb-0">
        <Hero />
        <Intro />
        <Highlights />
        <Journey />
        <Landscape />
        <Pricing />
        <Booking />
        <Tips />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyBookBar />
    </LanguageProvider>
  );
}
