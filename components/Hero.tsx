import Image from "next/image";

interface HeroProps {
  heading: string;
  subheading: string;
  showImage?: boolean;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
}

export function Hero({
  heading,
  subheading,
  showImage = false,
  ctaText = "Call 0452 621 366",
  ctaHref = "tel:0452621366",
  secondaryCtaText,
  secondaryCtaHref,
}: HeroProps) {
  return (
    <section
      id="hero"
      className={`relative flex items-center overflow-hidden pt-20 ${
        showImage ? "min-h-[70vh]" : "min-h-0"
      }`}
      aria-label="Hero"
    >
      {/* Background image (homepage only) */}
      {showImage && (
        <>
          <Image
            src="/images/hero.png"
            alt="Jim's Carpet Cleaning team with satisfied customers in Plympton"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white/30 to-transparent"
            aria-hidden="true"
          />
        </>
      )}

      {/* Subtle background pattern (non-image pages) */}
      {!showImage && (
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white" />
          <div className="absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-brand-blue/5 blur-[120px]" />
        </div>
      )}

      <div className="relative mx-auto flex w-full max-w-6xl justify-center px-6 py-24 lg:justify-end lg:pr-24">
        <div className={`max-w-lg ${showImage ? "rounded-2xl bg-white/90 p-6 shadow-lg backdrop-blur-sm md:p-8" : ""}`}>
          {/* Accent line */}
          <div className="line-accent mb-6 animate-fade-in-up" />

          <h1 className="animate-fade-in-up font-heading text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            {heading}
          </h1>

          <p className="mt-6 animate-fade-in-up animate-delay-100 text-lg leading-relaxed text-gray-600 sm:text-xl">
            {subheading}
          </p>

          <div className="mt-10 flex animate-fade-in-up animate-delay-200 flex-wrap gap-4">
            <a href={ctaHref} className="btn-primary">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {ctaText}
            </a>
            {secondaryCtaText && secondaryCtaHref && (
              <a href={secondaryCtaHref} className="btn-secondary">
                {secondaryCtaText}
              </a>
            )}
          </div>

          {/* Trust signals */}
          <div className="mt-12 flex animate-fade-in-up animate-delay-300 flex-wrap items-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-blue" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              Fully insured
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-blue" aria-hidden="true">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              Police-checked
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-blue" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              4.8/5 from 11,000+ reviews
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
