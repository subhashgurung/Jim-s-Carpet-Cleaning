export interface FAQ {
  question: string;
  answer: string;
}

export interface InternalLink {
  text: string;
  href: string;
}

export interface Service {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  heroHeading: string;
  heroSubheading: string;
  description: string;
  process: string[];
  features: string[];
  faqs: FAQ[];
  internalLinks: InternalLink[];
}

export const services: Service[] = [
  {
    slug: "carpet-cleaning",
    title: "Carpet Steam & Dry Cleaning",
    metaTitle: "Carpet Cleaning Plympton SA | From $149 — Jim's Cleaning",
    metaDescription:
      "Carpet steam and dry cleaning in Plympton from $149 for 3 rooms. 4-6 hour dry time for steam, 1-2 hours for dry clean. Call Basu on 0452 621 366.",
    heroHeading: "Carpet Cleaning in Plympton",
    heroSubheading:
      "Steam and dry cleaning from $149 for 3 average rooms. Most jobs done in under 2 hours.",
    description: `From $149 for 3 average rooms (up to 12sqm each). That's our starting price for hot water extraction — what most people call steam cleaning. It's the method recommended by carpet manufacturers because it gets the deepest clean, pulling out dirt, allergens, and bacteria that vacuuming can't reach. Drying time is typically 4 to 6 hours depending on ventilation and humidity.

Dry cleaning is the other option, and it's not just a cheaper version of steam. It uses a low-moisture compound that's worked into the carpet and then extracted. Drying time drops to 1 to 2 hours, which makes it a better choice for commercial spaces, bedrooms you need to use the same night, or situations where you can't have wet carpet for half a day. The trade-off is that dry cleaning doesn't go quite as deep — it's a maintenance clean, not a restoration clean.

Here's the honest bit: if your carpet is older than 15 years and the pile has crushed flat, no amount of cleaning will make it look new. It'll be cleaner and healthier, but flattened pile is a structural issue, not a dirt issue. If that's your situation, we'll tell you straight — you're better off putting the money toward new carpet.`,
    process: [
      "Pre-inspection — we check the carpet type, fibre, and condition, and identify any stains that need pre-treatment",
      "Furniture moving — we move light furniture free of charge (couches, coffee tables, dining chairs)",
      "Pre-vacuuming — thorough vacuum to remove loose soil and grit before any moisture touches the carpet",
      "Pre-spray treatment — alkaline cleaning solution applied to break down oils, grease, and ground-in soil",
      "Spot treatment — individual stains get targeted treatment based on the stain type (protein, tannin, oil-based)",
      "Hot water extraction — truck-mounted machine injects hot water at ~80°C and immediately extracts it along with loosened dirt",
      "Post-grooming — carpet pile is groomed to speed drying and leave an even finish",
      "Final walk-through — we show you the results and point out any stains that didn't fully come out (we won't pretend they're not there)",
    ],
    features: [
      "From $149 for 3 average rooms (up to 12sqm each)",
      "Truck-mounted hot water extraction system",
      "4-6 hour drying time for steam, 1-2 hours for dry cleaning",
      "Pre-vacuuming included in every job",
      "Spot and stain treatment included",
      "Light furniture moving at no extra cost",
      "Safe for wool, nylon, polyester, and polypropylene carpets",
      "Jim's Work Guarantee — not happy, we come back",
    ],
    faqs: [
      {
        question: "How much does carpet cleaning cost in Plympton?",
        answer:
          "From $149 for 3 average rooms (up to 12sqm each). Larger rooms, heavily soiled carpets, or stain treatments may increase the price. We quote before we start so there are no surprises.",
      },
      {
        question: "How long does carpet take to dry after steam cleaning?",
        answer:
          "4 to 6 hours for steam cleaning, 1 to 2 hours for dry cleaning. Open windows and turn on fans or air conditioning to speed it up. Avoid walking on the carpet in shoes until it's fully dry.",
      },
      {
        question: "Should I choose steam cleaning or dry cleaning?",
        answer:
          "Steam cleaning gives a deeper clean and is recommended by most carpet manufacturers. Choose dry cleaning if you need the carpet ready fast — say, a bedroom you're sleeping in that night, or an office that can't be closed for half a day.",
      },
      {
        question: "Can you remove all stains from carpet?",
        answer:
          "No. We'll be straight with you: some stains are permanent. Bleach marks, old paint, and some dye transfers can't be reversed. If a stain has been sitting for more than 6 months, our success rate drops to about 50%. We'll tell you upfront what we think we can and can't get out.",
      },
    ],
    internalLinks: [
      { text: "upholstery and leather cleaning", href: "/services/upholstery-leather-cleaning" },
      { text: "mattress cleaning", href: "/services/mattress-cleaning" },
      { text: "tile and grout cleaning", href: "/services/tile-grout-cleaning" },
      { text: "commercial carpet cleaning", href: "/services/commercial-cleaning" },
      { text: "carpet cleaning cost guide", href: "/blog/carpet-cleaning-cost-plympton" },
    ],
  },
  {
    slug: "upholstery-leather-cleaning",
    title: "Upholstery & Leather Cleaning",
    metaTitle: "Upholstery Cleaning Plympton SA | Sofas & Leather — Jim's",
    metaDescription:
      "Fabric and leather upholstery cleaning in Plympton. Sofas, armchairs, dining chairs. Fabric code tested. Call Basu on 0452 621 366 for a free quote.",
    heroHeading: "Upholstery & Leather Cleaning in Plympton",
    heroSubheading:
      "Fabric sofas, armchairs, dining chairs, and leather conditioning. We test before we clean.",
    description: `Your couch gets sat on every day but cleaned almost never. Most people go years — some never clean it at all. That's fine until you notice the arm rests are a different shade from the cushions, or someone with allergies starts sneezing every time they sit down.

We clean fabric upholstery using hot water extraction (same method as carpet, but with lower pressure and specialised hand tools) or dry cleaning for fabrics that can't handle moisture. Before we start, we test the fabric code. Every piece of upholstered furniture has a cleaning code — W means water-based cleaning is safe, S means solvent only, WS means either works, and X means professional cleaning only (no moisture at all). If we find an X-code fabric, we'll tell you what your options are rather than risk damaging it.

Leather is a different process entirely. We clean it with a pH-balanced leather cleaner, then apply a conditioner to stop it drying out and cracking. Fair warning: if the leather is already cracked and peeling, conditioning won't fix structural damage. We'll tell you that before we start. Some stains are also permanent on leather — ink, dye transfer from jeans, and sun fading won't come out with cleaning. We'd rather tell you upfront than charge you for a result you won't be happy with.`,
    process: [
      "Fabric code identification — we check the manufacturer's cleaning code tag before doing anything",
      "Pre-vacuuming — loose soil and debris removed with an upholstery attachment",
      "Spot testing — a small, hidden area is tested to confirm the cleaning method won't cause shrinkage or colour bleeding",
      "Pre-spray treatment — cleaning solution applied and agitated with a soft brush",
      "Extraction — hot water extraction with upholstery-specific hand tools (lower pressure than carpet cleaning)",
      "Leather items: pH-balanced cleaning followed by leather conditioner application",
      "Drying — fans positioned to speed up drying. Most upholstery dries within 3 to 4 hours",
    ],
    features: [
      "Fabric code testing on every job",
      "Hot water extraction and dry cleaning options",
      "Leather cleaning and conditioning",
      "Dining chair cleaning (per chair pricing available)",
      "Safe for most fabrics including microfibre, cotton, linen, and polyester",
      "Stain treatment included",
      "Jim's Work Guarantee",
    ],
    faqs: [
      {
        question: "Can you clean my fabric couch?",
        answer:
          "Almost certainly yes. We check the fabric cleaning code first and test a hidden area before starting. The only time we can't clean a couch is if it has an X cleaning code and no safe method exists, or if the fabric is so worn that cleaning would cause further damage. We'll tell you before we start.",
      },
      {
        question: "How long does upholstery take to dry?",
        answer:
          "3 to 4 hours for fabric upholstery. Leather is dry immediately after conditioning. We recommend not sitting on fabric upholstery until it's fully dry — throw a sheet over it if the kids won't listen.",
      },
      {
        question: "Can you remove pet hair from my couch?",
        answer:
          "Yes. The pre-vacuuming step removes most pet hair. The extraction process gets the rest along with embedded dander and allergens. If you have pets, we'd recommend upholstery cleaning at least once a year.",
      },
      {
        question: "Will cleaning fix the colour difference on my couch arms?",
        answer:
          "Usually yes. Arm rests and headrest areas darken from body oils and dirt. Cleaning typically brings them back to match the rest of the couch. If the colour difference is from sun fading rather than soiling, cleaning won't fix it — that's a fabric issue, not a dirt issue.",
      },
    ],
    internalLinks: [
      { text: "carpet steam cleaning", href: "/services/carpet-cleaning" },
      { text: "mattress cleaning", href: "/services/mattress-cleaning" },
      { text: "commercial cleaning", href: "/services/commercial-cleaning" },
      { text: "specialised cleaning services", href: "/services/specialised-cleaning" },
    ],
  },
  {
    slug: "tile-grout-cleaning",
    title: "Tile & Grout Cleaning",
    metaTitle: "Tile & Grout Cleaning Plympton SA | Jim's Carpet Cleaning",
    metaDescription:
      "Tile and grout deep cleaning in Plympton. High-pressure grout restoration for kitchens, bathrooms, and living areas. Call Basu on 0452 621 366.",
    heroHeading: "Tile & Grout Cleaning in Plympton",
    heroSubheading:
      "High-pressure deep clean that gets your grout lines back to their original colour.",
    description: `Tile floors are supposed to be the easy-care option. And they are — until the grout starts going grey. Or brown. Or black. Mopping pushes dirty water into the grout lines and the grout absorbs it like a sponge. Over time, the grout gets darker and no amount of mopping or scrubbing with a toothbrush gets it back.

Our process uses a high-pressure rotary cleaning tool with a contained spray head. It blasts hot water at the grout lines at pressure high enough to strip out years of embedded dirt, then vacuums it up immediately so there's no mess. The tile surfaces get cleaned at the same time. For most floors, the difference is obvious — grout lines go from dark grey or brown back to something close to their original colour. We can also apply a grout sealant afterwards to slow down future staining.

Straight talk though: if your grout is cracked, crumbling, or missing in places, cleaning it won't help. You need a tiler to regrout those areas first. We're also limited by the original grout colour — if your grout was always grey, it's not going to come up white. We'll be upfront about what's realistic before we quote.`,
    process: [
      "Assessment — check the tile type (ceramic, porcelain, natural stone) and grout condition",
      "Pre-treatment — alkaline cleaning solution applied to the grout lines and left to dwell for 5 to 10 minutes",
      "High-pressure rotary cleaning — contained spinning head applies high-pressure hot water while simultaneously extracting the dirty water",
      "Edge and corner work — hand tools used for areas the rotary head can't reach",
      "Rinse and extraction — clean water rinse to remove any remaining cleaning solution",
      "Optional grout sealing — penetrating sealer applied to protect grout lines from future staining",
      "Drying — most tile floors are walk-ready within 1 to 2 hours",
    ],
    features: [
      "High-pressure rotary cleaning system",
      "Contained spray head — no mess on walls or cabinets",
      "Works on ceramic, porcelain, and most natural stone tiles",
      "Grout line restoration",
      "Optional grout sealant application",
      "Kitchen, bathroom, laundry, and living area floors",
      "Safe for underfloor heating systems",
    ],
    faqs: [
      {
        question: "Can you make my grout look new again?",
        answer:
          "In most cases, yes — we can get grout lines back to very close to their original colour. The exception is grout that has been permanently stained by certain dyes or if the grout itself has deteriorated. If the grout is crumbling or cracked, you'll need a tiler to regrout before we can clean it.",
      },
      {
        question: "Do you clean natural stone tiles?",
        answer:
          "Yes, with the right approach. Natural stone like slate, travertine, and marble needs lower pressure and pH-neutral cleaners. We adjust our process for stone tiles to avoid etching or surface damage. We'll confirm the tile type before we start.",
      },
      {
        question: "How long does tile and grout cleaning take?",
        answer:
          "A standard bathroom takes about 30 to 45 minutes. A kitchen floor around 45 minutes to an hour. A full house with tiled living areas could be 2 to 3 hours. We'll give you a time estimate when we quote.",
      },
      {
        question: "Should I get the grout sealed after cleaning?",
        answer:
          "If the grout is unsanded (smooth), sealing is worth it — it slows down staining significantly. For sanded grout in low-traffic areas, it's less critical. We'll recommend it where it makes sense and won't push it where it doesn't.",
      },
    ],
    internalLinks: [
      { text: "carpet cleaning", href: "/services/carpet-cleaning" },
      { text: "commercial floor cleaning", href: "/services/commercial-cleaning" },
      { text: "specialised cleaning services", href: "/services/specialised-cleaning" },
      { text: "upholstery cleaning", href: "/services/upholstery-leather-cleaning" },
    ],
  },
  {
    slug: "mattress-cleaning",
    title: "Mattress Cleaning",
    metaTitle: "Mattress Cleaning Plympton SA | Dust Mite Removal — Jim's",
    metaDescription:
      "Mattress cleaning and dust mite removal in Plympton. Deep sanitisation and stain extraction. An average mattress holds 2 million dust mites. Call 0452 621 366.",
    heroHeading: "Mattress Cleaning in Plympton",
    heroSubheading:
      "Deep sanitisation, dust mite removal, and stain extraction. Because you spend a third of your life on this thing.",
    description: `An average mattress holds around 2 million dust mites. That's not scare tactics — it's what happens when you spend 7 to 8 hours a night shedding skin cells into a warm, humid surface. The mites themselves are harmless, but their droppings are a major trigger for asthma and allergies. If you wake up stuffy or sneezy and improve once you leave the bedroom, your mattress is probably the reason.

We clean mattresses using a combination of high-powered vacuuming, UV sanitisation, and hot water extraction for stain removal. The vacuum pulls out dust mites, dead skin, and general debris. The UV treatment kills bacteria and remaining mites. For stains — sweat yellowing, bodily fluids, spills — we use targeted extraction on the affected areas without saturating the mattress.

When not to bother: if your mattress is older than 8 to 10 years and sagging, cleaning it is spending money on something that needs replacing. A good mattress lasts about 10 years. After that, the support structure is gone and no clean is going to fix that. We'll tell you if we think you're better off putting the money toward a new one.`,
    process: [
      "Inspection — check mattress condition, stain types, and assess whether cleaning is worthwhile",
      "High-powered vacuuming — extraction of dust mites, dead skin cells, and surface debris",
      "UV sanitisation — UV-C light treatment to kill bacteria, mould spores, and dust mites",
      "Stain treatment — targeted extraction for sweat marks, spills, and bodily fluid stains",
      "Deodorising — natural deodoriser applied to neutralise odours (not just mask them)",
      "Drying — mattresses are typically ready to use the same evening. We recommend making the bed with fresh sheets once fully dry.",
    ],
    features: [
      "Dust mite extraction and elimination",
      "UV-C sanitisation treatment",
      "Stain removal (sweat, bodily fluids, spills)",
      "Natural deodorising — no harsh chemical residues",
      "All mattress types — innerspring, memory foam, latex, pillow-top",
      "Good for allergy and asthma sufferers",
      "Same-day use — mattress is ready by evening",
    ],
    faqs: [
      {
        question: "How often should I get my mattress cleaned?",
        answer:
          "Every 12 to 18 months for most households. Every 6 months if someone in the house has asthma or dust mite allergies. Between professional cleans, use a mattress protector and vacuum the mattress surface monthly.",
      },
      {
        question: "Can you remove yellow sweat stains from a mattress?",
        answer:
          "Yes, in most cases. Fresh sweat stains come out well. Older, set-in yellowing can be significantly reduced but may not disappear entirely, depending on how long the stain has been there and the mattress material.",
      },
      {
        question: "Is mattress cleaning safe for memory foam?",
        answer:
          "Yes. We adjust our method for memory foam — less moisture, no heavy extraction. Memory foam can't be soaked, so we use targeted spot cleaning and rely more on the vacuuming and UV sanitisation steps.",
      },
      {
        question: "Is it worth cleaning an old mattress?",
        answer:
          "If the mattress is under 8 years old and in good structural condition, yes. If it's sagging, lumpy, or over 10 years old, the money is better spent on a new mattress. We'll tell you honestly when we see it.",
      },
    ],
    internalLinks: [
      { text: "carpet cleaning for bedrooms", href: "/services/carpet-cleaning" },
      { text: "upholstery cleaning", href: "/services/upholstery-leather-cleaning" },
      { text: "specialised cleaning and sanitisation", href: "/services/specialised-cleaning" },
    ],
  },
  {
    slug: "commercial-cleaning",
    title: "Commercial Carpet Cleaning",
    metaTitle: "Commercial Carpet Cleaning Plympton SA | Jim's Cleaning",
    metaDescription:
      "Commercial carpet cleaning for offices, retail, and strata in Plympton. After-hours scheduling available. Maintenance programs. Call Basu on 0452 621 366.",
    heroHeading: "Commercial Carpet Cleaning in Plympton",
    heroSubheading:
      "Office, retail, and strata carpet cleaning. After-hours available so your business doesn't stop.",
    description: `Commercial carpet wears differently from residential carpet. You've got concentrated foot traffic in corridors and entries, office chairs grinding dirt in at desks, and nobody taking their shoes off. The wear patterns are predictable, which means the cleaning schedule should be too — not just when it starts looking bad.

We offer one-off deep cleans and scheduled maintenance programs. For most offices in the Plympton area, a quarterly maintenance clean with an annual deep clean keeps carpets in good condition and extends their lifespan. For retail with heavy foot traffic, monthly or bi-monthly is more realistic. We'll come out, look at your space, and tell you what schedule actually makes sense — not just the one that makes us the most money.

After-hours and weekend scheduling is available so your team and customers don't have to work around wet carpet. We can also coordinate with your strata manager if the cleaning is for common areas. For larger commercial jobs, we typically use dry cleaning methods because drying time matters more in a commercial environment — you can't tell staff to work from home because the carpet is wet.`,
    process: [
      "Site inspection — assess carpet type, condition, traffic patterns, and access requirements",
      "Cleaning plan — recommend the right method (steam or dry) and schedule based on your actual usage",
      "Scheduling — after-hours, weekends, or during business hours depending on your preference",
      "Pre-vacuuming — commercial-grade vacuum to remove surface soil and grit",
      "Cleaning — hot water extraction for deep cleans, low-moisture dry cleaning for maintenance cleans",
      "Spot treatment — high-traffic areas and visible stains get extra attention",
      "Furniture handling — desk chairs and light furniture moved and returned",
      "Completion report — summary of work done, any issues noted, and recommended next service date",
    ],
    features: [
      "After-hours and weekend scheduling",
      "One-off deep cleans and ongoing maintenance programs",
      "Office, retail, strata, and hospitality spaces",
      "Both steam and dry cleaning methods available",
      "Strata manager coordination",
      "Completion reports for property managers",
      "Fully insured with public liability coverage",
      "Jim's Work Guarantee applies to commercial jobs",
    ],
    faqs: [
      {
        question: "Do you clean outside business hours?",
        answer:
          "Yes. Most of our commercial work is done after hours or on weekends. We'll work around your schedule so there's no disruption to your staff or customers.",
      },
      {
        question: "How often should commercial carpet be cleaned?",
        answer:
          "It depends on foot traffic. A small office with 10 staff, twice a year is usually enough. A retail shopfront with constant foot traffic, every 1 to 2 months. We'll recommend a schedule based on your actual usage, not a one-size-fits-all answer.",
      },
      {
        question: "Do you offer maintenance contracts?",
        answer:
          "Yes. We set up a schedule that works for your space and budget — quarterly, monthly, or whatever makes sense. You get consistent pricing and priority booking. No lock-in contracts — if you're not happy, you stop.",
      },
      {
        question: "Can you handle multi-level office buildings?",
        answer:
          "Yes, within the Plympton and greater western Adelaide area. For very large commercial spaces (over 500sqm), we'll scope the job first and may split it across multiple sessions to keep the drying disruption manageable.",
      },
    ],
    internalLinks: [
      { text: "residential carpet cleaning", href: "/services/carpet-cleaning" },
      { text: "tile and grout cleaning for commercial floors", href: "/services/tile-grout-cleaning" },
      { text: "specialised cleaning and water damage", href: "/services/specialised-cleaning" },
      { text: "upholstery cleaning for office furniture", href: "/services/upholstery-leather-cleaning" },
    ],
  },
  {
    slug: "specialised-cleaning",
    title: "Specialised Cleaning Services",
    metaTitle: "Water Damage Restoration & Specialised Cleaning Plympton — Jim's",
    metaDescription:
      "Water damage restoration, duct cleaning, and on-site drape cleaning in Plympton. Mould risk starts at 48 hours. Call Basu on 0452 621 366 for urgent jobs.",
    heroHeading: "Specialised Cleaning Services in Plympton",
    heroSubheading:
      "Water damage restoration, duct cleaning, and drape cleaning. The jobs that don't fit neatly into a category.",
    description: `These are the services people don't think about until they need them urgently. Water damage from a burst pipe or storm doesn't wait for a convenient time, and every hour matters — mould can start developing within 48 hours of water exposure. If your carpet or flooring has been water-damaged, call immediately. Not tomorrow. Now.

For water damage restoration, we extract standing water, set up industrial drying equipment, and treat affected areas to prevent mould growth. The faster we get there, the more likely your carpet and underlay can be saved. After 72 hours of sitting wet, carpet underlay usually needs replacing regardless of what we do. Insurance typically covers water damage restoration — we can provide the documentation your insurer needs.

We also do duct cleaning and on-site drape cleaning. Duct cleaning is worth doing if you haven't had it done in 5+ years, if you notice dust coming from your vents, or if someone in the house has respiratory issues. Drape cleaning is done on-site — we don't take your curtains away. We clean them while they're hanging, which means no shrinkage risk from incorrect rehanging and no bare windows for a week.`,
    process: [
      "Water damage: Emergency call-out — we aim to respond the same day for water damage jobs",
      "Water damage: Water extraction — industrial pumps and extraction equipment remove standing water",
      "Water damage: Drying — commercial dehumidifiers and air movers set up to dry the area thoroughly",
      "Water damage: Mould prevention treatment — antimicrobial treatment applied to affected areas",
      "Water damage: Assessment report — documentation of damage and work done for insurance claims",
      "Duct cleaning: Inspection of duct system and vents",
      "Duct cleaning: High-powered vacuum and agitation tools clean inside the ductwork",
      "Drape cleaning: On-site steam cleaning while curtains remain hanging",
    ],
    features: [
      "Same-day response for water damage emergencies",
      "Industrial water extraction equipment",
      "Commercial dehumidifiers and air movers for drying",
      "Mould prevention treatment",
      "Insurance documentation provided",
      "Duct cleaning for split systems and ducted heating/cooling",
      "On-site drape cleaning — curtains stay hung",
      "Fully insured for all specialised work",
    ],
    faqs: [
      {
        question: "How quickly do you respond to water damage?",
        answer:
          "Same day whenever possible. Water damage is time-critical — mould can start growing within 48 hours. Call Basu directly on 0452 621 366. If it's after hours, leave a message and we'll call back first thing.",
      },
      {
        question: "Will my insurance cover water damage restoration?",
        answer:
          "In most cases, yes — if the damage was sudden and accidental (burst pipe, storm, appliance failure). We provide a detailed report of the damage and work done, which is what most insurers need to process a claim. Check your policy or call your insurer to confirm before the job if you want certainty.",
      },
      {
        question: "How often should ducts be cleaned?",
        answer:
          "Every 3 to 5 years for most homes. Sooner if you notice visible dust coming from the vents, musty odours when the system starts, or if someone in the household has respiratory issues. If you've just renovated, get the ducts cleaned — construction dust gets everywhere.",
      },
      {
        question: "Do you take curtains away to clean them?",
        answer:
          "No. We clean drapes on-site while they're still hanging. This avoids shrinkage from incorrect rehanging, and you don't have bare windows for a week. We steam clean them in place and they're dry within a few hours.",
      },
    ],
    internalLinks: [
      { text: "carpet steam cleaning", href: "/services/carpet-cleaning" },
      { text: "mattress cleaning and sanitisation", href: "/services/mattress-cleaning" },
      { text: "tile and grout cleaning", href: "/services/tile-grout-cleaning" },
      { text: "commercial cleaning services", href: "/services/commercial-cleaning" },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
