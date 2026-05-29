import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/content/blog-posts";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SchemaMarkup, breadcrumbSchema } from "@/components/SchemaMarkup";

export const metadata: Metadata = {
  title: "Carpet Cleaning Tips & Guides | Jim's Carpet Cleaning Plympton",
  description:
    "Practical carpet cleaning advice from a local Plympton professional. Pricing guides, stain removal tips, and honest answers about when to clean vs replace.",
  alternates: {
    canonical: "https://jimscarpetcleaningplympton.com.au/blog",
  },
};

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Blog" },
];

export default function BlogListingPage() {
  return (
    <>
      <SchemaMarkup schema={breadcrumbSchema(breadcrumbItems)} />
      <Breadcrumbs items={breadcrumbItems} />

      <section className="mx-auto max-w-6xl px-6 pb-24 pt-8">
        <div className="max-w-2xl">
          <div className="line-accent mb-4" />
          <h1 className="font-heading text-4xl font-bold text-gray-900 sm:text-5xl">
            Blog
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Straight answers about carpet cleaning in Adelaide&apos;s western suburbs. No fluff, no upselling &mdash; just what you need to know.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block"
              id={`blog-card-${post.slug}`}
            >
              <article className="glass-card flex h-full flex-col p-8">
                <time
                  dateTime={post.date}
                  className="text-xs text-gray-500"
                >
                  {new Date(post.date).toLocaleDateString("en-AU", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <h2 className="mt-3 font-heading text-lg font-semibold text-gray-900">
                  {post.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                  {post.metaDescription}
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-brand-blue transition-all group-hover:gap-3">
                  Read article
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
