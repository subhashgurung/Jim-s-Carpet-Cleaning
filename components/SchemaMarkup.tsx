interface SchemaMarkupProps {
  schema: Record<string, unknown> | Record<string, unknown>[];
}

export function SchemaMarkup({ schema }: SchemaMarkupProps) {
  const schemas = Array.isArray(schema) ? schema : [schema];

  return (
    <>
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
    </>
  );
}

/* ─── Schema Generators ─── */

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://jimscarpetcleaningplympton.com.au/#business",
    name: "Jim's Carpet Cleaning Plympton",
    description:
      "Professional carpet, upholstery, and tile cleaning in Plympton and Adelaide's western suburbs. From $149 for 3 rooms.",
    url: "https://jimscarpetcleaningplympton.com.au",
    telephone: "0452621366",
    email: "basu.thebe@jimscleaning.net.au",
    image: "https://jimscarpetcleaningplympton.com.au/images/hero.png",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Plympton",
      addressRegion: "SA",
      postalCode: "5038",
      addressCountry: "AU",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -34.9515,
      longitude: 138.5527,
    },
    areaServed: [
      "Plympton", "North Plympton", "South Plympton", "Plympton Park",
      "Glandore", "Kurralta Park", "Camden Park", "Netley",
      "Mile End", "Marleston", "Richmond", "Keswick",
      "Ashford", "Hilton", "Torrensville",
      "Edwardstown", "Novar Gardens", "Morphettville",
      "Glenelg", "West Beach", "Fulham",
    ].map((area) => ({
      "@type": "City",
      name: `${area}, SA`,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "11000",
      bestRating: "5",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "17:00",
      },
    ],
  };
}

export function serviceSchema(service: {
  title: string;
  slug: string;
  metaDescription: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    url: `https://jimscarpetcleaningplympton.com.au/services/${service.slug}`,
    provider: {
      "@type": "LocalBusiness",
      "@id": "https://jimscarpetcleaningplympton.com.au/#business",
      name: "Jim's Carpet Cleaning Plympton",
    },
    areaServed: {
      "@type": "City",
      name: "Plympton, SA",
    },
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbSchema(
  items: { label: string; href?: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href
        ? {
            item: `https://jimscarpetcleaningplympton.com.au${item.href}`,
          }
        : {}),
    })),
  };
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Basu Thebe",
    jobTitle: "Franchisee, Jim's Carpet Cleaning Plympton",
    worksFor: {
      "@type": "LocalBusiness",
      "@id": "https://jimscarpetcleaningplympton.com.au/#business",
      name: "Jim's Carpet Cleaning Plympton",
    },
  };
}
