import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactInfo } from "@/components/ContactInfo";
import {
  SchemaMarkup,
  localBusinessSchema,
  breadcrumbSchema,
} from "@/components/SchemaMarkup";

export const metadata: Metadata = {
  title: "Contact Jim's Carpet Cleaning Plympton | 0452 621 366",
  description:
    "Call Basu Thebe on 0452 621 366 for a free carpet cleaning quote in Plympton and Adelaide's western suburbs. Or book through Jim's national line on 131 546.",
  alternates: {
    canonical: "https://jimscarpetcleaningplympton.com.au/contact",
  },
  openGraph: {
    title: "Contact Jim's Carpet Cleaning Plympton",
    description:
      "Call 0452 621 366 for a free quote. Plympton and Adelaide's western suburbs.",
    url: "https://jimscarpetcleaningplympton.com.au/contact",
  },
};

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Contact" },
];

const serviceAreas = [
  "Plympton", "North Plympton", "South Plympton", "Plympton Park",
  "Glandore", "Kurralta Park", "Camden Park", "Netley",
  "Mile End", "Marleston", "Richmond", "Keswick",
  "Ashford", "Hilton", "Torrensville",
  "Edwardstown", "Novar Gardens", "Morphettville",
  "Glenelg", "West Beach", "Fulham",
];

export default function ContactPage() {
  return (
    <>
      <SchemaMarkup
        schema={[
          localBusinessSchema(),
          breadcrumbSchema(breadcrumbItems),
        ]}
      />

      <Breadcrumbs items={breadcrumbItems} />

      <article className="mx-auto max-w-6xl px-6 pb-24 pt-8">
        <div className="max-w-2xl">
          <div className="line-accent mb-4" />
          <h1 className="font-heading text-4xl font-bold text-gray-900 sm:text-5xl">
            Contact us
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            The fastest way to get a quote is to call. Basu picks up the phone himself &mdash; no call centres, no hold music. If he&apos;s on a job, leave a message and he&apos;ll call back the same day.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {/* Contact details */}
          <div className="space-y-8">
            <ContactInfo />

            {/* Service areas */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <h3 className="font-heading text-xl font-semibold text-gray-900">
                Service areas
              </h3>
              <div className="line-accent mt-3 mb-6" />
              <div className="flex flex-wrap gap-2">
                {serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-gray-200 px-3 py-1.5 text-xs text-gray-500 transition-colors hover:border-brand-blue hover:text-brand-blue"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm text-gray-500">
                Not listed? Call and ask. We may still be able to help depending on availability.
              </p>
            </div>

            {/* Jim's logo / brand */}
            <div className="flex items-center gap-6 rounded-2xl border border-gray-200 bg-gray-50 p-6">
              <Image
                src="/images/jimscarpetcleaning.jpg"
                alt="Jim's Carpet Cleaning brand logo"
                width={120}
                height={80}
                className="h-auto w-28 shrink-0"
              />
              <div>
                <p className="font-heading text-sm font-semibold text-gray-900">
                  Part of the Jim&apos;s Group
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Australia&apos;s most trusted home services franchise since 1982. Over 5,500 franchisees nationwide.
                </p>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="p-6 pb-0">
              <h3 className="font-heading text-xl font-semibold text-gray-900">
                Find us
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Plympton, SA 5038
              </p>
            </div>
            <div className="mt-4">
              <iframe
                src="https://maps.google.com/maps?q=Plympton+SA+5038&output=embed"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Jim's Carpet Cleaning Plympton location — Plympton SA 5038"
              />
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
