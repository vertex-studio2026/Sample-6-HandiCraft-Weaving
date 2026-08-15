import { products } from "./products";

/**
 * ─────────────────────────────────────────────────────────────
 *  CONTENT — stories, journal, testimonials, process, artisans.
 *  Swap in real artisan stories and imagery for your business.
 * ─────────────────────────────────────────────────────────────
 */
export const img = (n: string) => `/images/${n}`;

export const collections = [
  {
    id: "woven-bags",
    title: "Woven Bags",
    subtitle: "Everyday pieces, beautifully made.",
    image: img("collection-bags.jpg"),
    to: "/shop?collection=woven-bags",
  },
  {
    id: "market-baskets",
    title: "Market Baskets",
    subtitle: "Rooted in tradition.",
    image: img("collection-baskets.jpg"),
    to: "/shop?collection=market-baskets",
  },
  {
    id: "travel-totes",
    title: "Travel & Totes",
    subtitle: "Carry something with a story.",
    image: img("collection-travel.jpg"),
    to: "/shop?collection=travel-totes",
  },
  {
    id: "home-living",
    title: "Home & Living",
    subtitle: "Handcrafted textures for your space.",
    image: img("collection-home.jpg"),
    to: "/shop?collection=home-living",
  },
];

export const processSteps = [
  {
    num: "01",
    title: "Select",
    text: "Natural fibers and materials are carefully selected for strength, texture, and character.",
    image: img("process-select.jpg"),
  },
  {
    num: "02",
    title: "Prepare",
    text: "Each material is cleaned, prepared, and shaped by skilled artisans.",
    image: img("process-prepare.jpg"),
  },
  {
    num: "03",
    title: "Weave",
    text: "Traditional weaving techniques transform individual strands into beautiful forms.",
    image: img("process-weave.jpg"),
  },
  {
    num: "04",
    title: "Finish",
    text: "Every piece is carefully finished, inspected, and prepared for its new home.",
    image: img("process-finish.jpg"),
  },
];

export const sustainabilityFeatures = [
  {
    title: "Natural Materials",
    text: "We choose materials that feel as good as they look.",
    image: img("sustainability-1.jpg"),
  },
  {
    title: "Made by Hand",
    text: "Traditional techniques give every piece its own character.",
    image: img("sustainability-2.jpg"),
  },
  {
    title: "Small Batch",
    text: "We produce thoughtfully rather than endlessly.",
    image: img("sustainability-3.jpg"),
  },
  {
    title: "Built to Last",
    text: "Designed to be used, loved, repaired, and passed on.",
    image: img("sustainability-4.jpg"),
  },
];

export const testimonials = [
  {
    quote:
      "The craftsmanship is incredible. You can actually feel the difference when you hold the bag.",
    name: "Ananya R.",
    detail: "Jaipur",
  },
  {
    quote:
      "Beautiful, practical, and completely unique. I've received compliments every time I've used mine.",
    name: "Priya S.",
    detail: "Mumbai",
  },
  {
    quote:
      "It feels like buying a piece of someone's craft rather than just another accessory.",
    name: "Meera K.",
    detail: "Bengaluru",
  },
  {
    quote:
      "We ordered custom totes for our team retreat. Every single one was finished beautifully — and on time.",
    name: "Aarav M.",
    detail: "Corporate gifting",
  },
];

export const journalArticles = [
  {
    slug: "the-art-of-hand-weaving",
    title: "The Art of Hand Weaving",
    excerpt:
      "A closer look at the rhythms, tools, and patience behind a single woven piece.",
    image: img("journal-1.jpg"),
    category: "Craft",
    date: "Aug 02, 2026",
    readTime: "6 min read",
    body: [
      {
        heading: "The rhythm of the loom",
        text: "Weaving begins long before the first strand is lifted. It begins with the sound of the loom — a soft, steady percussion that has kept time in villages across the world for centuries. In our workshops, that rhythm is the heartbeat of the day.",
      },
      {
        heading: "Hands that remember",
        text: "A master weaver's hands remember patterns their minds learned decades ago. There is no manual for the tension of a strand, no diagram for the angle of a pull. It lives in the fingers — passed down, demonstration by demonstration, from one generation to the next.",
      },
      {
        heading: "Why we keep it slow",
        text: "A single bag can take a full day to weave. It would be faster to machine it in minutes, and cheaper too. But speed is not what we are making. We are making the opposite of fast — objects that carry time, patience, and a person's care.",
      },
    ],
  },
  {
    slug: "why-handmade-matters",
    title: "Why Handmade Matters",
    excerpt:
      "The quiet value of objects made slowly, honestly, and by hand.",
    image: img("journal-2.jpg"),
    category: "Philosophy",
    date: "Jul 18, 2026",
    readTime: "5 min read",
    body: [
      {
        heading: "Objects with memory",
        text: "When you hold a handmade object, you hold the hours of the person who made it. The slight irregularity of a weave, the warmth of a dye — these are not flaws. They are evidence that a human being was here.",
      },
      {
        heading: "A counter to disposability",
        text: "Machines make thousands of identical things a day. Hands make one. That difference changes how we treat the object — and how long we keep it. Handmade things are mended, not replaced.",
      },
      {
        heading: "Buying with meaning",
        text: "Every handmade purchase supports a person, a family, and a skill that machines cannot replace. It is a small vote for a slower, more human economy.",
      },
    ],
  },
  {
    slug: "inside-the-life-of-an-artisan",
    title: "Inside the Life of an Artisan",
    excerpt:
      "A day with Sunita Devi, who has woven jute for twenty-two years.",
    image: img("journal-3.jpg"),
    category: "People",
    date: "Jun 30, 2026",
    readTime: "7 min read",
    body: [
      {
        heading: "4:30 AM, Sikar",
        text: "Sunita Devi begins before sunrise, when the air is cool enough for jute to behave. She sorts the day's fiber by hand, feeling each strand for strength before it ever meets the loom.",
      },
      {
        heading: "The middle of the day",
        text: "Weaving happens in the golden hours of the morning. By noon, the light changes and the work changes with it — finishing edges, tying handles, checking tension line by line.",
      },
      {
        heading: "Evening, and tomorrow's plan",
        text: "In the evening, Sunita teaches her daughter the patterns her own mother taught her. 'The hands are the library,' she says. 'We must keep it stocked.'",
      },
    ],
  },
  {
    slug: "from-natural-fiber-to-finished-bag",
    title: "From Natural Fiber to Finished Bag",
    excerpt:
      "Following a single strand from the field to the final stitch.",
    image: img("journal-4.jpg"),
    category: "Process",
    date: "Jun 08, 2026",
    readTime: "6 min read",
    body: [
      {
        heading: "The field",
        text: "It starts with plants — jute, seagrass, palm, bamboo. Grown without irrigation-heavy monoculture, these fibers are among the most sustainable materials on earth.",
      },
      {
        heading: "The drying yard",
        text: "Harvested fiber is washed, sun-dried, and sorted by hand. The drying yard is where the color of each season is decided by the sun itself.",
      },
      {
        heading: "The loom, the needle, the final stitch",
        text: "From sorted strand to woven cloth to sewn bag — the journey takes weeks and many hands. The final stitch is always hand-sewn, by a person who signs their work with care.",
      },
    ],
  },
  {
    slug: "5-ways-to-style-a-woven-bag",
    title: "5 Ways to Style a Woven Bag",
    excerpt:
      "From farmer's market to evening out — one bag, five moods.",
    image: img("journal-5.jpg"),
    category: "Style",
    date: "May 22, 2026",
    readTime: "4 min read",
    body: [
      {
        heading: "1. The market run",
        text: "Pair a woven tote with linen and flat sandals. The basket's natural texture makes even a grocery run look intentional.",
      },
      {
        heading: "2. The city walk",
        text: "Carry a structured woven shoulder bag with tailored trousers. Contrast is the trick — soft texture, sharp line.",
      },
      {
        heading: "3. Beach days",
        text: "A large market basket holds everything. Toss in a linen towel and you're done — effortless by design.",
      },
      {
        heading: "4. Evening smalls",
        text: "A handwoven clutch with an indigo kurta or a slip dress. Texture reads as jewellery when the light hits it.",
      },
      {
        heading: "5. The home edit",
        text: "Not every woven piece belongs on a shoulder. Wall baskets and planters give a room the same warm, lived-in feel.",
      },
    ],
  },
  {
    slug: "the-beauty-of-imperfection",
    title: "The Beauty of Imperfection",
    excerpt:
      "Why no two handmade pieces are exactly alike — and why that's the point.",
    image: img("journal-6.jpg"),
    category: "Philosophy",
    date: "May 04, 2026",
    readTime: "5 min read",
    body: [
      {
        heading: "Wabi-sabi, everywhere",
        text: "Japanese wabi-sabi finds beauty in imperfection, impermanence, and incompleteness. Handwoven objects are its quiet ambassadors — each one slightly, gloriously different.",
      },
      {
        heading: "The fingerprint of craft",
        text: "The tension of a strand, the pressure of a thumb, the temperature of a dye bath — every variable leaves a trace. That trace is the artisan's fingerprint.",
      },
      {
        heading: "A piece of a person",
        text: "When you own something handmade, you own a moment of someone's life. That is not an imperfection. It is the entire point.",
      },
    ],
  },
];

export const getArticle = (slug: string) =>
  journalArticles.find((a) => a.slug === slug);

export const artisans = [
  {
    name: "Sunita Devi",
    craft: "Jute & tote weaving",
    village: "Sikar, Rajasthan",
    image: img("artisan.jpg"),
    years: "22 years",
    quote:
      "Every bag I weave carries a little of my morning. When someone carries it across a city, I feel that day travel with them.",
  },
  {
    name: "Pushpa Bai",
    craft: "Palm & fiber weaving",
    village: "Kutch, Gujarat",
    image: img("story-7.jpg"),
    years: "31 years",
    quote:
      "My mother taught me when I was nine. Now I teach my daughters — and the pattern continues, which is all that matters.",
  },
  {
    name: "Vijay Rana",
    craft: "Heavy-duty carryalls",
    village: "Nagpur, Maharashtra",
    image: img("t14.jpg"),
    years: "17 years",
    quote:
      "A good carryall should outlive its owner's impatience. I weave it to be strong first, beautiful second — it ends up being both.",
  },
];

export const processDetail = [
  {
    title: "Traditional Techniques",
    text: "We work with weaving traditions that predate written history — pit looms, hand-coiling, twill, and twining. Each technique is chosen for the character it gives the finished piece.",
    image: img("t17.jpg"),
  },
  {
    title: "Natural Materials",
    text: "Jute, seagrass, palm leaf, bamboo, cotton, and cane — sourced from farms and co-operatives we know by name. Dyed with plant-based dyes wherever color is needed.",
    image: img("t1.jpg"),
  },
  {
    title: "Slow Production",
    text: "A small batch takes weeks, not days. We refuse deadlines that would force shortcuts, because the finished object is only as good as the unhurried hours inside it.",
    image: img("t3.jpg"),
  },
];

export const customServices = [
  {
    title: "Custom Bags",
    text: "Shapes, sizes, and silhouettes designed around your brand.",
  },
  {
    title: "Corporate Gifting",
    text: "Wrapped, labelled, and ready — gifting programs from 50 to 5,000 pieces.",
  },
  {
    title: "Wedding Favors",
    text: "Small handmade keepsakes your guests will actually keep.",
  },
  {
    title: "Boutique Collections",
    text: "Curated capsule ranges exclusive to your store.",
  },
  {
    title: "Bulk Orders",
    text: "Large runs managed end-to-end, from fiber to finished box.",
  },
  {
    title: "Custom Colors & Patterns",
    text: "We develop new weaves and dye palettes around your identity.",
  },
  {
    title: "Private Label",
    text: "Your name on our craft — full private-label production.",
  },
  {
    title: "Design Collaboration",
    text: "Work with our design team to co-create a signature piece.",
  },
];

export const faqs = [
  {
    q: "How long does shipping take?",
    a: "Orders ship within 3–5 working days. Domestic delivery takes 4–8 working days; international shipping takes 8–15 working days depending on destination. Tracking is shared via email and WhatsApp.",
  },
  {
    q: "Do you ship internationally?",
    a: "Yes. We ship worldwide. International shipping is calculated at checkout and includes customs documentation.",
  },
  {
    q: "What is your return policy?",
    a: "Unused items can be returned within 7 days of delivery for a refund or exchange. Custom and bulk orders are non-returnable but every piece is quality-checked before dispatch.",
  },
  {
    q: "Are the pieces truly handmade?",
    a: "Yes — every piece is woven, stitched, and finished by hand. Because of this, slight variations in texture, color, and shape are part of the character of each item.",
  },
  {
    q: "Can I place a bulk or custom order?",
    a: "Absolutely. Visit our Custom Orders page and share your requirement. Our team responds within 2 working days with samples, timelines, and pricing.",
  },
  {
    q: "How should I care for my woven piece?",
    a: "Keep woven pieces dry and out of direct sunlight when not in use. Spot clean with a damp cloth; avoid machine washing. Read the full care guide in our Help section.",
  },
];

export const customOrderOptions = [
  "Custom bags",
  "Corporate gifting",
  "Wedding favors",
  "Boutique collection",
  "Bulk order",
  "Private label",
  "Something else",
];

export const estimatedQuantities = [
  "Up to 50",
  "50 – 200",
  "200 – 500",
  "500 – 1,000",
  "1,000+",
  "Not sure yet",
];

export const instagramPosts = [
  img("instagram-1.jpg"),
  img("instagram-2.jpg"),
  img("instagram-3.jpg"),
  img("instagram-4.jpg"),
  img("instagram-5.jpg"),
  img("instagram-6.jpg"),
];

export const productCount = products.length;
