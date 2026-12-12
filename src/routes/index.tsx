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
import { es } from "@/content/es";
import { absoluteUrl } from "@/content/site";

const TOUR_PRICE = es.pricing.price.replace(/[^\d.]/g, "");

/**
 * Schema.org data for search engines and AI crawlers.
 * Built from the default (Spanish) content file, so price and FAQ never drift.
 */
function structuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristTrip",
        "@id": absoluteUrl("/#tour"),
        name: `${es.brand.name} — ${es.brand.tourName}`,
        description: es.footer.tagline,
        image: absoluteUrl("/og.jpg"),
        touristType: ["Amantes de la naturaleza", "Fotógrafos", "Grupos pequeños"],
        itinerary: {
          "@type": "ItemList",
          numberOfItems: es.journey.steps.length,
          itemListElement: es.journey.steps.map((step, index) => ({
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
        mainEntity: es.faq.items.map((item) => ({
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
        title: es.meta.title,
      },
      {
        name: "description",
        content: es.meta.description,
      },
      {
        property: "og:title",
        content: es.meta.title,
      },
      {
        property: "og:description",
        content: es.meta.description,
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
