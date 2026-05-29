import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { blogPosts } from "@/content/blog-posts";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQ } from "@/components/FAQ";
import { TableOfContents } from "@/components/TableOfContents";
import {
  SchemaMarkup,
  faqSchema,
  breadcrumbSchema,
  personSchema,
} from "@/components/SchemaMarkup";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: `https://jimscarpetcleaningplympton.com.au/blog/${post.slug}`,
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: `https://jimscarpetcleaningplympton.com.au/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.lastUpdated,
      authors: [post.author.name],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: post.title },
  ];

  const tocItems = post.sections.map((section) => ({
    id: section.id,
    label: section.heading,
  }));

  return (
    <>
      <SchemaMarkup
        schema={[
          faqSchema(post.faqs),
          breadcrumbSchema(breadcrumbItems),
          personSchema(),
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.metaDescription,
            datePublished: post.date,
            dateModified: post.lastUpdated,
            author: {
              "@type": "Person",
              name: post.author.name,
              jobTitle: post.author.role,
            },
            publisher: {
              "@type": "Organization",
              name: "Jim's Carpet Cleaning Plympton",
              url: "https://jimscarpetcleaningplympton.com.au",
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://jimscarpetcleaningplympton.com.au/blog/${post.slug}`,
            },
          },
        ]}
      />

      <Breadcrumbs items={breadcrumbItems} />

      <article className="mx-auto max-w-6xl px-6 pb-24 pt-8">
        {/* Header */}
        <header className="max-w-3xl">
          <div className="line-accent mb-4" />
          <h1 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          {/* Author byline */}
          <div className="mt-8 flex items-center gap-4">
            <Image
              src={post.author.image}
              alt={post.author.name}
              width={48}
              height={48}
              className="rounded-full border border-gray-200"
            />
            <div>
              <p className="font-heading text-sm font-semibold text-gray-900">
                {post.author.name}
              </p>
              <p className="text-xs text-gray-500">{post.author.role}</p>
            </div>
            <span className="text-gray-400">&middot;</span>
            <time dateTime={post.lastUpdated} className="text-xs text-gray-500">
              Updated{" "}
              {new Date(post.lastUpdated).toLocaleDateString("en-AU", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          </div>
        </header>

        {/* Layout: TOC + Content */}
        <div className="mt-14 grid gap-12 lg:grid-cols-[280px_1fr]">
          {/* Sidebar — Table of Contents */}
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <TableOfContents items={tocItems} />
            </div>
          </aside>

          {/* Main content */}
          <div className="max-w-3xl">
            {/* Mobile TOC */}
            <div className="mb-10 lg:hidden">
              <TableOfContents items={tocItems} />
            </div>

            {/* Sections */}
            <div className="prose-custom">
              {post.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-28">
                  <h2>{section.heading}</h2>
                  <div dangerouslySetInnerHTML={{ __html: section.body }} />
                </section>
              ))}
            </div>

            {/* FAQ */}
            <FAQ items={post.faqs} />

            {/* Internal links */}
            {post.internalLinks && post.internalLinks.length > 0 && (
              <section className="mt-12" aria-label="Related services">
                <h2 className="font-heading text-xl font-bold text-gray-900">
                  Related services
                </h2>
                <div className="line-accent mt-3 mb-6" />
                <div className="grid gap-3 sm:grid-cols-2">
                  {post.internalLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="glass-card block p-5 text-sm text-brand-blue transition-colors hover:text-gray-900"
                      style={{ transform: "none" }}
                    >
                      {link.text} &rarr;
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* External links */}
            {post.externalLinks && post.externalLinks.length > 0 && (
              <section className="mt-10" aria-label="Further reading">
                <h2 className="font-heading text-xl font-bold text-gray-900">
                  Further reading
                </h2>
                <div className="line-accent mt-3 mb-6" />
                <ul className="space-y-2">
                  {post.externalLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-brand-blue underline underline-offset-4 transition-colors hover:text-gray-900"
                      >
                        {link.text}
                        <span className="ml-1 text-gray-400">&nearr;</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* CTA */}
            <section className="mt-16 rounded-2xl border border-gray-200 bg-gray-50 p-10 text-center" aria-label="Get a quote">
              <h2 className="font-heading text-2xl font-bold text-gray-900">
                Need a quote for your place?
              </h2>
              <p className="mt-3 text-gray-600">
                Call Basu directly for a free, no-obligation price.
              </p>
              <div className="mt-6">
                <a href="tel:0452621366" className="btn-primary">
                  Call 0452 621 366
                </a>
              </div>
            </section>
          </div>
        </div>
      </article>
    </>
  );
}
