export function ContactInfo() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm" style={{ transform: "none" }}>
      <h3 className="font-heading text-xl font-semibold text-gray-900">
        Get in touch
      </h3>
      <div className="line-accent mt-3 mb-6" />

      <div className="space-y-5">
        {/* Direct mobile */}
        <a
          href="tel:0452621366"
          className="group flex items-start gap-4 rounded-lg p-3 transition-colors hover:bg-gray-50"
          id="contact-mobile"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-brand-blue">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500">Basu Thebe (direct)</p>
            <p className="text-lg font-semibold text-brand-blue transition-colors group-hover:text-gray-900">
              0452 621 366
            </p>
          </div>
        </a>

        {/* National booking line */}
        <a
          href="tel:131546"
          className="group flex items-start gap-4 rounded-lg p-3 transition-colors hover:bg-gray-50"
          id="contact-national"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-brand-blue">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500">National Booking Line</p>
            <p className="text-lg font-semibold text-brand-blue transition-colors group-hover:text-gray-900">
              131 546
            </p>
            <p className="text-xs text-gray-500">7 days, 8am &ndash; 8pm</p>
          </div>
        </a>

        {/* Email */}
        <a
          href="mailto:basu.thebe@jimscleaning.net.au"
          className="group flex items-start gap-4 rounded-lg p-3 transition-colors hover:bg-gray-50"
          id="contact-email"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-brand-blue">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="text-sm font-medium text-brand-blue transition-colors group-hover:text-gray-900">
              basu.thebe@jimscleaning.net.au
            </p>
          </div>
        </a>

        {/* Hours */}
        <div className="flex items-start gap-4 rounded-lg p-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-brand-blue">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500">Hours</p>
            <p className="text-sm text-gray-600">Mon &ndash; Fri: 7am &ndash; 7pm</p>
            <p className="text-sm text-gray-600">Saturday: 8am &ndash; 5pm</p>
            <p className="text-sm text-gray-600">Sunday: By appointment</p>
          </div>
        </div>
      </div>
    </div>
  );
}
