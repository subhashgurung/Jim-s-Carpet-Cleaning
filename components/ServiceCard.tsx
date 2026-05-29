import Link from "next/link";

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
}

export function ServiceCard({ title, description, href, icon }: ServiceCardProps) {
  return (
    <Link href={href} className="group block" id={`service-card-${href.split("/").pop()}`}>
      <article className="glass-card flex h-full flex-col p-8">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-brand-blue transition-colors group-hover:bg-blue-100">
          {icon}
        </div>
        <h3 className="font-heading text-lg font-semibold text-gray-900">
          {title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
          {description}
        </p>
        <div className="mt-6 flex items-center gap-2 text-sm font-medium text-brand-blue transition-all group-hover:gap-3">
          Learn more
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </div>
      </article>
    </Link>
  );
}
