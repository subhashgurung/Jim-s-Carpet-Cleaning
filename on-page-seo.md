# On-Page SEO Checklist

## Jim's Carpet Cleaning Plympton — SEO Standards

Every page on the site must meet these requirements before publishing. No exceptions.

---

## 1. Title Tag

- **Max length:** 60 characters (Google truncates after ~60)
- **Format:** Primary Keyword | Secondary Context | Brand
- **Keyword position:** Primary keyword appears in the first half of the title
- **Unique:** Every page has a unique title tag. No duplicates across the site.

**Examples:**
- `Carpet Cleaning Plympton SA | From $149 — Jim's Cleaning`
- `Tile & Grout Cleaning Plympton | Jim's Carpet Cleaning`
- `Carpet Cleaning Cost Plympton SA | 2025 Pricing Guide`

**Anti-patterns:**
- Don't stuff multiple keywords: ~~"Carpet Cleaning Plympton, Carpet Cleaner Plympton, Carpet Steam Cleaning Plympton"~~
- Don't use the brand name first: ~~"Jim's Carpet Cleaning | Carpet Cleaning Plympton"~~

---

## 2. Meta Description

- **Max length:** 155 characters
- **Include:** Primary keyword, a specific number or fact, and a clear call-to-action
- **Tone:** Direct. No hype. Include the thing people are searching for.

**Examples:**
- `Carpet cleaning in Plympton from $149 for 3 rooms. Steam and dry cleaning by Jim's. 4.8/5 stars. Call Basu on 0452 621 366 for a free quote.` (143 chars)
- `Professional tile and grout cleaning in Plympton, Adelaide. High-pressure deep clean with same-day results. Call 0452 621 366.` (126 chars)

**Anti-patterns:**
- Don't be vague: ~~"We offer the best carpet cleaning services in your area. Contact us today."~~
- Don't skip the CTA: always include a phone number or action

---

## 3. Heading Hierarchy

### H1
- **One per page.** No exceptions.
- **Includes the primary keyword** naturally
- **Not identical to the title tag** — rephrase slightly
- **Under 70 characters**

### H2
- Section headings. Use 3-8 per page depending on content length.
- Include secondary keywords where natural
- Each H2 should be scannable — a reader skimming H2s should understand the page structure

### H3
- Sub-sections under H2s
- **Never skip from H1 to H3** — always have an H2 parent
- Use for FAQ questions, process steps, sub-topics

### H4-H6
- Rarely needed. Use only for deeply nested content (e.g., tables of contents in long blog posts)

---

## 4. Internal Linking

- **Minimum 3, target 5 per page**
- Link to other service pages using descriptive anchor text
- Link to relevant blog posts
- Don't use "click here" as anchor text — use descriptive text that includes the target page's keyword

**Good anchor text:** "our tile and grout cleaning service" linking to /services/tile-grout-cleaning
**Bad anchor text:** "click here" or "learn more"

### Internal Link Map

| From Page | Link To | Anchor Text Example |
|-----------|---------|-------------------|
| Carpet Cleaning | Upholstery Cleaning | "upholstery and leather cleaning" |
| Carpet Cleaning | Blog: Cost Guide | "carpet cleaning cost breakdown" |
| Upholstery Cleaning | Carpet Cleaning | "carpet steam cleaning" |
| Tile & Grout | Carpet Cleaning | "carpet cleaning in Plympton" |
| Mattress Cleaning | Carpet Cleaning | "bedroom carpet cleaning" |
| Commercial Cleaning | Carpet Cleaning | "residential carpet cleaning" |
| Specialised Cleaning | Carpet Cleaning | "standard carpet cleaning" |
| Blog posts | Relevant service pages | Use the service keyword naturally |

---

## 5. External Linking (Blog Posts)

- **2-3 authoritative external links per blog post**
- Open in new tab (`target="_blank"` with `rel="noopener noreferrer"`)
- Link to authoritative, non-competing sources

**Good sources:**
- Carpet Institute of Australia (carpet-institute.com.au)
- SA Government consumer rights (sa.gov.au)
- Fair Trading / tenancy authorities
- Health authorities (for dust mite / allergen claims)
- Australian Competition and Consumer Commission (accc.gov.au)

**Never link to:**
- Competitor websites
- Low-quality directories
- Sites that might disappear

---

## 6. Image Optimisation

### Alt Text
- **Descriptive and specific:** Describe what's in the image
- **Include keyword** if the image is relevant to the page topic — but only if natural
- **Max 125 characters**

**Good:** `alt="Carpet steam cleaning in progress on beige loop pile carpet in Plympton home"`
**Bad:** `alt="carpet cleaning"` or `alt="image1"` or `alt=""`

### File Names
- Use descriptive, hyphenated names: `carpet-steam-cleaning-plympton.webp`
- Not `IMG_3847.jpg` or `photo1.png`

### Format & Size
- Use WebP format with JPEG fallback
- Max file size: 200KB for hero images, 100KB for inline images
- Provide width and height attributes to prevent layout shift

---

## 7. JSON-LD Structured Data

Every page type requires specific structured data:

### All Pages
```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Jim's Carpet Cleaning Plympton",
  "telephone": "0452 621 366",
  "email": "basu.thebe@jimscleaning.net.au",
  "areaServed": ["Plympton", "Glandore", "Kurralta Park", ...],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "11000"
  }
}
```

### Service Pages
```json
{
  "@type": "Service",
  "name": "Carpet Steam Cleaning",
  "provider": { "@type": "LocalBusiness", "name": "Jim's Carpet Cleaning Plympton" },
  "areaServed": { "@type": "City", "name": "Plympton" },
  "offers": {
    "@type": "Offer",
    "price": "149",
    "priceCurrency": "AUD",
    "description": "From $149 for 3 average rooms"
  }
}
```

### Blog Posts
```json
{
  "@type": "Article",
  "headline": "...",
  "author": { "@type": "Person", "name": "Basu Thebe" },
  "datePublished": "2025-03-15",
  "dateModified": "2025-11-20",
  "publisher": { "@type": "LocalBusiness", "name": "Jim's Carpet Cleaning Plympton" }
}
```

### FAQ Pages / Sections
```json
{
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How much does carpet cleaning cost in Plympton?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "From $149 for 3 average rooms..."
      }
    }
  ]
}
```

---

## 8. FAQ Sections

- **Every service page:** 3-5 FAQs
- **Every blog post:** 3-5 FAQs
- **Format:** Question as H3, answer as paragraph
- **Answer structure:** Direct answer first sentence. Context in second sentence. Done.
- **Include FAQ schema** (JSON-LD) for all FAQ sections
- **Questions should match real search queries** — use Google's "People Also Ask" as a source

---

## 9. Breadcrumbs

- Present on every page except the homepage
- Format: Home > Services > Carpet Cleaning
- Use BreadcrumbList schema markup
- Breadcrumbs should be clickable links

```json
{
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://jimscarpetcleaningplympton.com.au/" },
    { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://jimscarpetcleaningplympton.com.au/services/" },
    { "@type": "ListItem", "position": 3, "name": "Carpet Cleaning" }
  ]
}
```

---

## 10. Open Graph & Twitter Cards

Every page needs these meta tags:

```html
<meta property="og:title" content="Carpet Cleaning Plympton | From $149 — Jim's" />
<meta property="og:description" content="Steam and dry carpet cleaning in Plympton..." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://jimscarpetcleaningplympton.com.au/services/carpet-cleaning" />
<meta property="og:image" content="https://jimscarpetcleaningplympton.com.au/images/og-carpet-cleaning.jpg" />
<meta property="og:locale" content="en_AU" />

<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="..." />
<meta name="twitter:description" content="..." />
<meta name="twitter:image" content="..." />
```

**OG Image requirements:**
- 1200 x 630 pixels
- Include business name and service
- Keep text minimal and readable

---

## 11. Canonical URL

- Every page must have a self-referencing canonical tag
- Format: `<link rel="canonical" href="https://jimscarpetcleaningplympton.com.au/services/carpet-cleaning" />`
- Use absolute URLs, not relative
- Use the preferred URL format (with or without trailing slash — pick one and be consistent)
- **No trailing slash** is our standard

---

## 12. Content Length Guidelines

| Page Type | Minimum Words | Target Words |
|-----------|--------------|-------------|
| Service page | 800 | 1,200–1,500 |
| Blog post | 1,200 | 1,500–2,500 |
| Suburb page | 400 | 600–800 |
| Homepage | 600 | 800–1,000 |
| About page | 400 | 600–800 |

**Quality over quantity.** A tight 800-word service page that answers every question beats a 2,000-word page padded with fluff. Never add words just to hit a target.

---

## 13. URL Structure

- **Lowercase, hyphenated:** `/services/carpet-cleaning`
- **No underscores, no spaces, no uppercase**
- **Short and descriptive:** `/blog/carpet-cleaning-cost-plympton` not `/blog/2025/03/15/how-much-does-professional-carpet-cleaning-cost-in-plympton-sa`
- **No stop words unless they aid readability**

---

## 14. Page Speed Considerations

- Largest Contentful Paint (LCP): under 2.5 seconds
- First Input Delay (FID): under 100ms
- Cumulative Layout Shift (CLS): under 0.1
- Lazy-load images below the fold
- Preload critical fonts and above-the-fold images
- Use Next.js Image component for automatic optimisation

---

## Pre-Publish Checklist

Before any page goes live, verify:

- [ ] Title tag: unique, under 60 chars, keyword in first half
- [ ] Meta description: under 155 chars, includes CTA and number
- [ ] H1: one per page, includes keyword, different from title tag
- [ ] Heading hierarchy: no skipped levels
- [ ] Internal links: minimum 3
- [ ] External links (blog): 2-3 authoritative sources
- [ ] All images: alt text, WebP format, under 200KB
- [ ] JSON-LD: LocalBusiness + page-specific schema
- [ ] FAQ schema: if FAQs present on page
- [ ] Breadcrumb: present and marked up
- [ ] Canonical: self-referencing, absolute URL
- [ ] OG tags: title, description, image, URL
- [ ] Content: minimum word count met
- [ ] URL: lowercase, hyphenated, clean
- [ ] Mobile: page renders correctly on mobile
- [ ] Speed: LCP under 2.5s
