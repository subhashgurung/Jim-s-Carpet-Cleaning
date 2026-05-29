import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Hero } from "@/components/Hero";
import { ServiceCard } from "@/components/ServiceCard";
import {
  SchemaMarkup,
  localBusinessSchema,
} from "@/components/SchemaMarkup";

export const metadata: Metadata = {
  title: "Jim's Carpet Cleaning Plympton | From $149 — Adelaide Western Suburbs",
  description:
    "Professional carpet cleaning in Plympton, SA. Steam cleaning from $149 for 3 rooms. Upholstery, tile & grout, mattress cleaning. Fully insured, police-checked. Call Basu on 0452 621 366.",
  alternates: {
    canonical: "https://jimscarpetcleaningplympton.com.au",
  },
  openGraph: {
    title: "Jim's Carpet Cleaning Plympton | From $149",
    description:
      "Professional carpet cleaning in Plympton and Adelaide's western suburbs. Backed by the Jim's Work Guarantee.",
    url: "https://jimscarpetcleaningplympton.com.au",
  },
};

const services = [
  {
    title: "Carpet Cleaning",
    description:
      "Hot water extraction and low-moisture dry cleaning for residential carpets. From $149 for 3 average rooms.",
    href: "/services/carpet-cleaning",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <path d="M12 6V2" />
        <path d="M6 6V4" />
        <path d="M18 6V4" />
        <path d="M2 12h20" />
      </svg>
    ),
  },
  {
    title: "Upholstery & Leather",
    description:
      "Fabric couches, armchairs, dining chairs, and leather conditioning. We test every fabric before we start.",
    href: "/services/upholstery-leather-cleaning",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" />
        <path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0z" />
        <path d="M4 18v2" />
        <path d="M20 18v2" />
      </svg>
    ),
  },
  {
    title: "Tile & Grout",
    description:
      "High-pressure deep cleaning for tiled floors and grout lines. We bring the grout back to its original colour.",
    href: "/services/tile-grout-cleaning",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    title: "Mattress Cleaning",
    description:
      "Deep sanitisation, dust mite removal, and stain extraction. The average mattress holds around 2 million dust mites.",
    href: "/services/mattress-cleaning",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 4v16" />
        <path d="M22 4v16" />
        <path d="M2 8h20" />
        <path d="M2 16h20" />
        <rect x="2" y="8" width="20" height="8" rx="2" />
      </svg>
    ),
  },
  {
    title: "Commercial Cleaning",
    description:
      "Office and retail carpet care with after-hours scheduling. Maintenance programs to extend carpet life and reduce replacement costs.",
    href: "/services/commercial-cleaning",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <path d="M9 22v-4h6v4" />
        <path d="M8 6h.01" />
        <path d="M16 6h.01" />
        <path d="M8 10h.01" />
        <path d="M16 10h.01" />
        <path d="M8 14h.01" />
        <path d="M16 14h.01" />
      </svg>
    ),
  },
  {
    title: "Specialised Services",
    description:
      "Water damage restoration, duct cleaning, and on-site drape cleaning. For the jobs that don't fit neatly into a category.",
    href: "/services/specialised-cleaning",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
];

const serviceAreas = [
  "Plympton", "North Plympton", "South Plympton", "Plympton Park",
  "Glandore", "Kurralta Park", "Camden Park", "Netley",
  "Mile End", "Marleston", "Richmond", "Keswick",
  "Ashford", "Hilton", "Torrensville",
  "Edwardstown", "Novar Gardens", "Morphettville",
  "Glenelg", "West Beach", "Fulham",
];

export default function HomePage() {
  return (
    <>
      <SchemaMarkup schema={localBusinessSchema()} />

      {/* Hero */}
      <Hero
        heading="Carpet cleaning in Plympton. Done right."
        subheading="From $149 for 3 rooms. Hot water extraction, upholstery, tile and grout — across Adelaide's western suburbs. Fully insured, police-checked, and backed by the Jim's Work Guarantee."
        showImage
        ctaText="Call Basu — 0452 621 366"
        ctaHref="tel:0452621366"
        secondaryCtaText="View services"
        secondaryCtaHref="/services/carpet-cleaning"
      />

      {/* Services Section */}
      <section id="services" className="bg-gray-50 py-24" aria-label="Our services">
        <div className="mx-auto max-w-6xl px-6">
          <div className="line-accent mb-4" />
          <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
            What we clean
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-gray-600">
            Six core services covering everything from a quick 3-room freshen-up to full water damage restoration. If we can&apos;t fix it, we&apos;ll tell you.
          </p>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.href} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us — with equipment image */}
      <section
        id="why-choose-us"
        className="border-y border-gray-200 bg-white py-24"
        aria-label="Why choose Jim's Carpet Cleaning Plympton"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <div className="line-accent mb-4" />
              <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
                Why Plympton chooses Jim&apos;s
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-gray-600">
                We could list a dozen reasons but here are the ones our customers actually mention. Most of it comes down to doing what we say we&apos;ll do, when we say we&apos;ll do it.
              </p>

              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {[
                  {
                    title: "Jim's Work Guarantee",
                    desc: "Not happy with the result? We come back and redo it. No arguments, no extra charge.",
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                    ),
                  },
                  {
                    title: "From $149",
                    desc: "Three average rooms, pre-vacuumed, pre-sprayed, and steam cleaned. The price we quote is the price you pay.",
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="12" y1="1" x2="12" y2="23" />
                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                      </svg>
                    ),
                  },
                  {
                    title: "4.8 out of 5",
                    desc: "Based on 11,000+ reviews on ProductReview.com.au across the Jim's Cleaning network.",
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ),
                  },
                  {
                    title: "Insured & Checked",
                    desc: "Every Jim's franchisee is fully insured, police-checked, and professionally trained. Non-negotiable.",
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                    ),
                  },
                ].map((item) => (
                  <div key={item.title} className="glass-card p-5" style={{ transform: "none" }}>
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-brand-blue">
                      {item.icon}
                    </div>
                    <h3 className="font-heading text-base font-semibold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Equipment image + trust badge */}
            <div className="space-y-6">
              <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
                <Image
                  src="/images/machine.webp"
                  alt="Jim's Carpet Cleaning truck-mounted Boxcer carpet cleaning machine"
                  width={640}
                  height={400}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="flex items-center gap-6 rounded-2xl border border-gray-200 bg-gray-50 p-6">
                <Image
                  src="/images/2021topfranchise.jpg"
                  alt="2021 Top Franchise Award — Australia's Best Rated Franchises, Overall Top 10"
                  width={100}
                  height={100}
                  className="h-auto w-24 shrink-0"
                />
                <div>
                  <p className="font-heading text-sm font-semibold text-gray-900">
                    Australia&apos;s Top 10 Franchise
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Jim&apos;s Group ranked in the Top 10 for brand, support, lifestyle, and expansion by TopFranchise.com.au.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section id="service-areas" className="bg-white py-24" aria-label="Service areas">
        <div className="mx-auto max-w-6xl px-6">
          <div className="line-accent mb-4" />
          <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
            Suburbs we cover
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-gray-600">
            Based in Plympton, we service Adelaide&apos;s inner-west and south-western suburbs. If your suburb isn&apos;t listed, call and ask &mdash; we might still be able to help.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {serviceAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-gray-200 bg-gray-50 px-5 py-2.5 text-sm text-gray-600 transition-colors hover:border-brand-blue hover:text-brand-blue"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="cta"
        className="border-t border-gray-200 bg-brand-blue py-24"
        aria-label="Get a free quote"
      >
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
            Free quote. No obligations.
          </h2>
          <p className="mt-4 text-lg text-blue-100">
            Call Basu directly or book through the Jim&apos;s national line. We&apos;ll give you a straight price for the whole job &mdash; no hourly surprises.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href="tel:0452621366" className="inline-flex items-center gap-2 rounded-lg bg-white px-8 py-4 font-heading font-medium text-brand-blue shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call 0452 621 366
            </a>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg border-2 border-white/30 px-8 py-4 font-heading font-medium text-white transition-all hover:border-white hover:bg-white/10">
              View contact details
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
