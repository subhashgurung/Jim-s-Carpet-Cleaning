export interface BlogAuthor {
  name: string;
  role: string;
  image: string;
}

export interface BlogSection {
  heading: string;
  id: string;
  body: string;
}

export interface BlogFAQ {
  question: string;
  answer: string;
}

export interface BlogLink {
  text: string;
  href: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  author: BlogAuthor;
  date: string;
  lastUpdated: string;
  keyword: string;
  secondaryKeywords: string[];
  sections: BlogSection[];
  faqs: BlogFAQ[];
  internalLinks: BlogLink[];
  externalLinks: BlogLink[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "carpet-cleaning-cost-plympton",
    title: "How Much Does Carpet Cleaning Cost in Plympton?",
    metaTitle: "Carpet Cleaning Cost Plympton SA | 2025 Pricing Guide",
    metaDescription:
      "Carpet cleaning in Plympton costs from $149 for 3 rooms. See real pricing for steam cleaning, dry cleaning, and end-of-lease in Adelaide's western suburbs.",
    author: {
      name: "Basu Thebe",
      role: "Jim's Carpet Cleaning Plympton",
      image: "/images/logo.png",
    },
    date: "2025-03-15",
    lastUpdated: "2025-11-20",
    keyword: "carpet cleaning cost plympton",
    secondaryKeywords: [
      "carpet cleaning Adelaide cost",
      "steam cleaning price Adelaide",
      "end of lease carpet cleaning Plympton",
    ],
    sections: [
      {
        heading: "The Short Answer: From $149 for 3 Rooms",
        id: "pricing-summary",
        body: `<p>Carpet cleaning in Plympton starts from $149 for 3 average-sized rooms (up to 12sqm each). That's for hot water extraction — what most people call steam cleaning. It's the most common method and the one recommended by carpet manufacturers.</p>

<p>That $149 is a starting price, not a flat fee. The actual cost depends on room sizes, carpet condition, how long it's been since the last clean, and whether you need stain treatment. Most 3-bedroom homes in Plympton, South Plympton, and Plympton Park come in between $149 and $250 for all bedrooms and the lounge. We quote before we start, so you know the exact price before any work begins.</p>`,
      },
      {
        heading: "Pricing by Service Type",
        id: "pricing-by-type",
        body: `<p>Not all carpet cleaning methods cost the same, and they don't all do the same job. Here's how the main options compare for homes in the Plympton area:</p>

<table>
  <thead>
    <tr>
      <th>Method</th>
      <th>Best For</th>
      <th>Typical Price (3 rooms)</th>
      <th>Drying Time</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Steam cleaning (hot water extraction)</td>
      <td>Deep cleaning, annual cleans, end-of-lease</td>
      <td>From $149</td>
      <td>4–6 hours</td>
    </tr>
    <tr>
      <td>Dry cleaning (low-moisture)</td>
      <td>Maintenance cleans, quick turnaround</td>
      <td>From $149</td>
      <td>1–2 hours</td>
    </tr>
    <tr>
      <td>Stain treatment (add-on)</td>
      <td>Specific stubborn stains</td>
      <td>$20–$50 per stain</td>
      <td>Included in overall dry time</td>
    </tr>
  </tbody>
</table>

<p>Steam cleaning is the better value for most situations. Dry cleaning is worth considering when you need the carpet back in use quickly — an office that can't close, or a bedroom you're sleeping in that same night.</p>`,
      },
      {
        heading: "End-of-Lease Carpet Cleaning in Plympton",
        id: "end-of-lease",
        body: `<p>End-of-lease carpet cleaning is the most common reason people in Plympton call us, especially around the suburbs with a lot of rentals — Plympton Park, Kurralta Park, Glandore, and Mile End.</p>

<p>For a standard 3-bedroom rental, end-of-lease carpet cleaning typically runs between $149 and $280, depending on the size and condition. Most property managers and agents in the City of West Torrens will accept a receipt from a professional carpet cleaner as part of the final inspection. We provide a tax invoice on the spot.</p>

<p>Common issues with rental carpets: the entry and hallway are always the worst because everyone walks through in shoes. Pet stains are the next biggest factor. If the previous tenant had pets and you're taking over the lease, mention that when you book — we may need to do a pet odour treatment as well.</p>

<p>Timing tip: don't leave it until the last day before inspection. Book at least 3 to 5 days before your final inspection date. That gives the carpet time to dry fully and gives you a buffer if something comes up.</p>`,
      },
      {
        heading: "What Affects the Price",
        id: "price-factors",
        body: `<p>Four things move the price up or down from that $149 starting point:</p>

<p><strong>Room size.</strong> "Average" means up to 12sqm — roughly 3m x 4m. Larger lounge rooms (20sqm+) or open-plan living areas cost more because they take longer and use more cleaning solution. A big lounge room might count as 1.5 or 2 rooms in the quote.</p>

<p><strong>Soil level.</strong> A carpet that gets vacuumed weekly and was professionally cleaned a year ago is a straightforward job. A rental carpet that hasn't been cleaned in 5 years with ground-in dirt in the traffic lanes takes more time, more pre-spray, and more passes with the extraction wand. Heavier soiling means a higher price.</p>

<p><strong>Carpet type.</strong> Most residential carpet in Plympton is nylon or polypropylene (solution-dyed), which handles steam cleaning well. Wool carpet needs lower temperatures and more care, which adds time. If you have wool carpet, mention it when you call so we can quote accurately.</p>

<p><strong>Furniture moving.</strong> We move light furniture (coffee tables, dining chairs, small side tables) at no extra charge. Heavy items like full bookcases, entertainment units, beds, and pianos stay put — we clean around them. If you want us to move heavy furniture, we can arrange it for an additional fee, but most people just move the big stuff themselves before we arrive.</p>`,
      },
      {
        heading: "When NOT to Bother with Carpet Cleaning",
        id: "when-not-to-clean",
        body: `<p>This is the section most carpet cleaners won't write. We will, because we'd rather you spend your money well than pay for something that won't deliver.</p>

<p><strong>Carpet older than 15 years with crushed pile.</strong> If the pile has lost its bounce and lies flat in traffic areas, cleaning will make it cleaner but it won't look good. Flattened pile is a structural issue in the fibre — no cleaning method reverses it. Save the $149 and put it toward new carpet.</p>

<p><strong>Severe water damage that sat for more than 72 hours.</strong> If the carpet was soaked from a burst pipe or flood and it's been more than 3 days without drying, the underlay is almost certainly ruined and mould has likely started. The carpet might be salvageable but the underlay will need replacing. Call us for a water damage assessment rather than a standard clean.</p>

<p><strong>Carpet with heavy bleach damage.</strong> If someone has poured bleach on the carpet trying to clean a stain, those bleach spots are permanent colour loss. No cleaning will bring the colour back. You're looking at patching, dyeing (which rarely matches well), or replacement.</p>

<p><strong>Multiple large pet urine stains that have soaked through to the underlay.</strong> Surface urine stains respond well to treatment. But if the carpet has been used as a pet toilet repeatedly and the urine has soaked through the carpet backing into the underlay, cleaning the surface won't fix the smell. The underlay needs replacing in those areas.</p>`,
      },
      {
        heading: "Professional Cleaning vs DIY Hire Machine",
        id: "professional-vs-diy",
        body: `<p>Hire machines from Bunnings or supermarkets cost around $60 to $80 per day. So you save about $70 to $90 compared to a professional clean. Here's what you give up for that saving:</p>

<table>
  <thead>
    <tr>
      <th>Factor</th>
      <th>Professional (truck-mounted)</th>
      <th>DIY hire machine</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Water temperature</td>
      <td>~80°C (from truck-mounted heater)</td>
      <td>~50–60°C (electric element in the machine)</td>
    </tr>
    <tr>
      <td>Suction power</td>
      <td>Truck-mounted vacuum (significantly stronger)</td>
      <td>Portable motor (adequate for light soiling)</td>
    </tr>
    <tr>
      <td>Drying time</td>
      <td>4–6 hours</td>
      <td>8–24 hours (often longer because of weaker extraction)</td>
    </tr>
    <tr>
      <td>Risk of over-wetting</td>
      <td>Low (trained operator)</td>
      <td>High (most common DIY mistake)</td>
    </tr>
    <tr>
      <td>Pre-spray treatment</td>
      <td>Included — professional-grade solutions</td>
      <td>Basic solution included, no targeted stain treatment</td>
    </tr>
    <tr>
      <td>Your time</td>
      <td>0 hours (we do it)</td>
      <td>3–5 hours (pickup, setup, cleaning, return)</td>
    </tr>
  </tbody>
</table>

<p>Hire machines work fine for light maintenance between professional cleans. If you spilled something on one room and want to freshen it up, a hire machine is a reasonable option. For a full house clean, heavily soiled carpet, end-of-lease, or anything with actual stains, the professional result is noticeably better. Most people who try the DIY route on a serious cleaning job end up calling a professional anyway — and now the carpet has extra moisture sitting in it.</p>`,
      },
    ],
    faqs: [
      {
        question: "How much does carpet cleaning cost in Plympton?",
        answer:
          "From $149 for 3 average rooms (up to 12sqm each). Most 3-bedroom homes come in between $149 and $250 for bedrooms and lounge. We quote on-site before starting so you know the exact price.",
      },
      {
        question: "Is end-of-lease carpet cleaning required in SA?",
        answer:
          "It depends on your lease agreement. Most rental agreements in South Australia require the property to be returned in the same condition (fair wear and tear excluded). Most agents in the Plympton area expect a professional carpet cleaning receipt as part of the final inspection.",
      },
      {
        question: "How long does carpet cleaning take?",
        answer:
          "A 3-bedroom home typically takes 1 to 1.5 hours to clean. Drying takes 4 to 6 hours for steam cleaning, 1 to 2 hours for dry cleaning. Total time from arrival to packing up is usually under 2 hours for a standard home.",
      },
      {
        question: "Do I need to vacuum before the carpet cleaner comes?",
        answer:
          "No. We pre-vacuum as part of our standard process. If you vacuum beforehand it won't hurt, but it's not necessary and we don't charge less if you do.",
      },
      {
        question: "Can I walk on the carpet after steam cleaning?",
        answer:
          "Yes, but wear clean socks or bare feet — no shoes. The carpet will be damp for 4 to 6 hours. Walking on it is fine, just avoid placing furniture back on the wet carpet until it's fully dry to prevent staining from furniture legs.",
      },
    ],
    internalLinks: [
      {
        text: "carpet steam and dry cleaning services",
        href: "/services/carpet-cleaning",
      },
      {
        text: "upholstery and leather cleaning",
        href: "/services/upholstery-leather-cleaning",
      },
      {
        text: "commercial carpet cleaning",
        href: "/services/commercial-cleaning",
      },
      {
        text: "tile and grout cleaning",
        href: "/services/tile-grout-cleaning",
      },
      {
        text: "specialised cleaning and water damage restoration",
        href: "/services/specialised-cleaning",
      },
    ],
    externalLinks: [
      {
        text: "Carpet Institute of Australia — carpet care tips",
        href: "https://www.carpet-institute.com.au",
      },
      {
        text: "SA Government — bond and tenancy rights",
        href: "https://www.sa.gov.au/topics/housing/renting-and-letting",
      },
      {
        text: "ACCC — your consumer rights for services",
        href: "https://www.accc.gov.au/consumers/consumer-rights-guarantees",
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
