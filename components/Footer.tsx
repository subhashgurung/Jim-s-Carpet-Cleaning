import Link from "next/link";

const serviceLinks = [
  { href: "/services/carpet-cleaning", label: "Carpet Cleaning" },
  { href: "/services/upholstery-leather-cleaning", label: "Upholstery Cleaning" },
  { href: "/services/tile-grout-cleaning", label: "Tile & Grout" },
  { href: "/services/mattress-cleaning", label: "Mattress Cleaning" },
  { href: "/services/commercial-cleaning", label: "Commercial" },
  { href: "/services/specialised-cleaning", label: "Specialised Services" },
];

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const serviceAreas = [
  "Plympton", "North Plympton", "South Plympton", "Plympton Park",
  "Glandore", "Kurralta Park", "Camden Park", "Netley",
  "Mile End", "Marleston", "Richmond", "Hilton",
  "Torrensville", "Edwardstown", "Glenelg", "Fulham",
];

export function Footer() {
  return (
    <footer
      id="site-footer"
      className="border-t border-gray-800 bg-gray-900 text-white"
      aria-label="Site footer"
    >
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div>
            <h2 className="font-heading text-lg font-semibold text-white">
              Jim&apos;s Carpet Cleaning
            </h2>
            <p className="mt-1 text-sm text-blue-300">Plympton</p>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Professional carpet and upholstery cleaning across Adelaide&apos;s western suburbs.
              Backed by the Jim&apos;s Work Guarantee.
            </p>
            <div className="mt-6 space-y-2 text-sm">
              <a
                href="tel:0452621366"
                className="block text-gray-400 transition-colors hover:text-white"
              >
                0452 621 366
              </a>
              <a
                href="mailto:basu.thebe@jimscleaning.net.au"
                className="block text-gray-400 transition-colors hover:text-white"
              >
                basu.thebe@jimscleaning.net.au
              </a>
            </div>
          </div>

          {/* Services column */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-gray-500">
              Services
            </h3>
            <ul className="mt-4 space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links column */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-gray-500">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-gray-500">
                National Booking Line
              </h3>
              <a
                href="tel:131546"
                className="mt-2 block text-lg font-semibold text-blue-300 transition-colors hover:text-white"
              >
                131 546
              </a>
              <p className="text-xs text-gray-500">7 days, 8am &ndash; 8pm</p>
            </div>
          </div>

          {/* Service Areas column */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-gray-500">
              Service Areas
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-500"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 border-t border-gray-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} Jim&apos;s Carpet Cleaning Plympton.
              ABN 46 596 583 900. All rights reserved.
            </p>
            <p className="text-xs text-gray-500">
              Basu Thebe &mdash; Licensed Jim&apos;s Group Franchisee
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
