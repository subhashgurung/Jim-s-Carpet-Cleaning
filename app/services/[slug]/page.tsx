import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { services } from "@/content/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQ } from "@/components/FAQ";
import {
  SchemaMarkup,
  serviceSchema,
  faqSchema,
  breadcrumbSchema,
} from "@/components/SchemaMarkup";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

/* Map slugs to relevant images from /public/images */
const serviceImages: Record<string, { src: string; alt: string }> = {
  "carpet-cleaning": { src: "/images/working.png", alt: "Professional carpet cleaning technician at work in a home" },
  "upholstery-leather-cleaning": { src: "/images/working.png", alt: "Upholstery cleaning technician cleaning furniture" },
  "tile-grout-cleaning": { src: "/images/floorcleaning.jpg", alt: "Floor tile and grout being deep cleaned with professional equipment" },
  "mattress-cleaning": { src: "/images/working.png", alt: "Mattress being deep cleaned and sanitised" },
  "commercial-cleaning": { src: "/images/machine.webp", alt: "Jim's Carpet Cleaning truck-mounted machine for commercial jobs" },
  "specialised-cleaning": { src: "/images/machine.webp", alt: "Specialised cleaning equipment for water damage and duct cleaning" },
};

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `https://jimscarpetcleaningplympton.com.au/services/${service.slug}`,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `https://jimscarpetcleaningplympton.com.au/services/${service.slug}`,
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services/carpet-cleaning" },
    { label: service.title },
  ];

  const otherServices = services.filter((s) => s.slug !== slug).slice(0, 3);
  const serviceImage = serviceImages[slug];

  return (
    <>
      <SchemaMarkup
        schema={[
          serviceSchema(service),
          faqSchema(service.faqs),
          breadcrumbSchema(breadcrumbItems),
        ]}
      />

      <Breadcrumbs items={breadcrumbItems} />

      <article className="mx-auto max-w-6xl px-6 pb-24 pt-8">
        {/* Header with image */}
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_400px]">
          <header className="max-w-3xl">
            <div className="line-accent mb-4" />
            <h1 className="font-heading text-4xl font-bold text-gray-900 sm:text-5xl">
              {service.heroHeading}
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-gray-600">
              {service.heroSubheading}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="tel:0452621366" className="btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Get a free quote
              </a>
            </div>
          </header>

          {/* Service-specific image */}
          {serviceImage && (
            <div className="hidden overflow-hidden rounded-2xl border border-gray-200 shadow-sm lg:block">
              <Image
                src={serviceImage.src}
                alt={serviceImage.alt}
                width={400}
                height={300}
                className="h-auto w-full object-cover"
              />
            </div>
          )}
        </div>

        {/* Description */}
        <section className="mt-16 max-w-3xl" aria-label="Service description">
          <div
            className="prose-custom"
            dangerouslySetInnerHTML={{ __html: service.description }}
          />
        </section>

        {/* Process */}
        {service.process && service.process.length > 0 && (
          <section className="mt-16" aria-label="Our process" id="process">
            <h2 className="font-heading text-2xl font-bold text-gray-900">
              How it works
            </h2>
            <div className="line-accent mt-3 mb-8" />
            <div className="grid gap-4 sm:grid-cols-2">
              {service.process.map((step, index) => {
                const parts = typeof step === 'string' ? step.split(" — ") : [step, ""];
                const title = parts[0];
                const detail = parts.length > 1 ? parts.slice(1).join(" — ") : "";
                
                return (
                <div key={index} className="glass-card flex items-start gap-5 p-6" style={{ transform: "none" }}>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 font-heading text-sm font-semibold text-brand-blue">
                    {(index + 1).toString().padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-gray-900">
                      {title}
                    </h3>
                    {detail && (
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">
                      {detail}
                    </p>
                    )}
                  </div>
                </div>
              )})}
            </div>
          </section>
        )}

        {/* Features */}
        {service.features && service.features.length > 0 && (
          <section className="mt-16" aria-label="What's included" id="features">
            <h2 className="font-heading text-2xl font-bold text-gray-900">
              What&apos;s included
            </h2>
            <div className="line-accent mt-3 mb-8" />
            <div className="grid gap-3 sm:grid-cols-2">
              {service.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-brand-blue" aria-hidden="true">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  <span className="text-sm text-gray-600">{feature}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FAQ */}
        <div className="mt-8 max-w-3xl">
          <FAQ items={service.faqs} />
        </div>

        {/* Internal Links — Other Services */}
        <section className="mt-16" aria-label="Other services" id="other-services">
          <h2 className="font-heading text-2xl font-bold text-gray-900">
            Other services you might need
          </h2>
          <div className="line-accent mt-3 mb-8" />
          <div className="grid gap-4 sm:grid-cols-3">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="glass-card block p-6 transition-colors"
              >
                <h3 className="font-heading text-base font-semibold text-gray-900">
                  {other.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                  {other.heroSubheading}
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-brand-blue">
                  Learn more &rarr;
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-20 rounded-2xl border border-gray-200 bg-gray-50 p-10 text-center sm:p-14" aria-label="Get a quote">
          <h2 className="font-heading text-2xl font-bold text-gray-900 sm:text-3xl">
            Ready to book?
          </h2>
          <p className="mt-3 text-gray-600">
            Call Basu for a free, no-obligation quote. The price we quote is the price you pay.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href="tel:0452621366" className="btn-primary">
              Call 0452 621 366
            </a>
            <Link href="/contact" className="btn-secondary">
              All contact options
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
