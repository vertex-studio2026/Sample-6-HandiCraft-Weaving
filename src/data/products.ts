/**
 * ─────────────────────────────────────────────────────────────
 *  PRODUCTS — replace with your real catalogue.
 *  images live in /public/images (swap the files, keep names).
 * ─────────────────────────────────────────────────────────────
 */
export type Category =
  | "bags"
  | "totes"
  | "baskets"
  | "clutches"
  | "accessories"
  | "home";

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  compareAt?: number;
  category: Category;
  collection: "woven-bags" | "market-baskets" | "travel-totes" | "home-living";
  image: string;
  hoverImage: string;
  gallery: string[];
  material: string;
  dimensions: string;
  color: string;
  colors: string[];
  description: string;
  badge?: "Bestseller" | "New" | "Limited";
  bestseller?: boolean;
  isNew?: boolean;
  rating: number;
  reviews: number;
  artisan: { name: string; village: string };
  stock: number;
}

const img = (n: string) => `/images/${n}`;

export const products: Product[] = [
  {
    id: "sienna-woven-tote",
    name: "The Sienna Woven Tote",
    tagline: "Everyday pieces, beautifully made.",
    price: 3850,
    category: "totes",
    collection: "travel-totes",
    image: img("p1-sienna.jpg"),
    hoverImage: img("t6.jpg"),
    gallery: [img("p1-sienna.jpg"), img("t1.jpg"), img("t5.jpg")],
    material: "Hand-dyed jute & cotton webbing",
    dimensions: '38 × 32 × 14 cm · strap drop 26 cm',
    color: "Natural sand",
    colors: ["Natural sand", "Terracotta", "Muted olive"],
    description:
      "A generously sized woven tote built for slow mornings and long days. Woven by hand from naturally dyed jute, it softens beautifully with every use.",
    badge: "Bestseller",
    bestseller: true,
    rating: 4.9,
    reviews: 128,
    artisan: { name: "Sunita Devi", village: "Sikar, Rajasthan" },
    stock: 14,
  },
  {
    id: "mara-handwoven-bag",
    name: "The Mara Handwoven Bag",
    tagline: "Woven in palm, lined in cotton.",
    price: 4500,
    category: "bags",
    collection: "woven-bags",
    image: img("p2-mara.jpg"),
    hoverImage: img("t7.jpg"),
    gallery: [img("p2-mara.jpg"), img("t3.jpg"), img("t13.jpg")],
    material: "Palm fiber & cotton lining",
    dimensions: '30 × 26 × 10 cm · strap drop 22 cm',
    color: "Amber",
    colors: ["Amber", "Smoke", "Natural"],
    description:
      "The Mara is woven strand by strand from palm fiber, then lined in handspun cotton. Warm amber tones make it the companion every neutral wardrobe wants.",
    badge: "Bestseller",
    bestseller: true,
    rating: 4.8,
    reviews: 96,
    artisan: { name: "Pushpa Bai", village: "Kutch, Gujarat" },
    stock: 9,
  },
  {
    id: "terra-market-basket",
    name: "The Terra Market Basket",
    tagline: "Rooted in tradition.",
    price: 2850,
    category: "baskets",
    collection: "market-baskets",
    image: img("p3-terra.jpg"),
    hoverImage: img("t9.jpg"),
    gallery: [img("p3-terra.jpg"), img("t2.jpg"), img("t16.jpg")],
    material: "Natural seagrass & bamboo handles",
    dimensions: '40 × 28 cm · depth 26 cm',
    color: "Warm wheat",
    colors: ["Warm wheat", "Natural", "Sage"],
    description:
      "The basket that started it all — the Terra carries market hauls, picnics, and beach days with the quiet confidence of a piece made by hand.",
    bestseller: true,
    rating: 4.9,
    reviews: 154,
    artisan: { name: "Maya Shree", village: "Alleppey, Kerala" },
    stock: 22,
  },
  {
    id: "nila-everyday-tote",
    name: "The Nila Everyday Tote",
    tagline: "Carry something with a story.",
    price: 3200,
    category: "totes",
    collection: "travel-totes",
    image: img("p4-nila.jpg"),
    hoverImage: img("t12.jpg"),
    gallery: [img("p4-nila.jpg"), img("t6.jpg"), img("t1.jpg")],
    material: "Handwoven straw & cotton",
    dimensions: '36 × 30 × 12 cm · strap drop 24 cm',
    color: "Soft ivory",
    colors: ["Soft ivory", "Wheat", "Dusty rose"],
    description:
      "Light, sturdy, and impossibly pretty — the Nila is the tote you reach for every single day, whether you're headed to work or wandering a new city.",
    isNew: true,
    rating: 4.7,
    reviews: 64,
    artisan: { name: "Rekha Yadav", village: "Bhilwara, Rajasthan" },
    stock: 18,
  },
  {
    id: "aria-woven-shoulder",
    name: "The Aria Woven Shoulder Bag",
    tagline: "Small bag, big presence.",
    price: 4750,
    category: "bags",
    collection: "woven-bags",
    image: img("p5-aria.jpg"),
    hoverImage: img("t13.jpg"),
    gallery: [img("p5-aria.jpg"), img("t10.jpg"), img("t5.jpg")],
    material: "Handwoven grass & brass hardware",
    dimensions: '24 × 20 × 8 cm · strap drop 28 cm',
    color: "Charcoal weave",
    colors: ["Charcoal weave", "Ivory", "Clay"],
    description:
      "An elegant structured shoulder bag woven on a traditional pit loom. The Aria dresses up denim and dresses down evening wear with equal grace.",
    badge: "Limited",
    rating: 4.8,
    reviews: 71,
    artisan: { name: "Kavita Sen", village: "Varanasi, Uttar Pradesh" },
    stock: 6,
  },
  {
    id: "nomad-carryall",
    name: "The Nomad Carryall",
    tagline: "For journeys, long or short.",
    price: 5200,
    category: "bags",
    collection: "travel-totes",
    image: img("p6-nomad.jpg"),
    hoverImage: img("t14.jpg"),
    gallery: [img("p6-nomad.jpg"), img("t3.jpg"), img("t8.jpg")],
    material: "Dense woven fiber & leather handles",
    dimensions: '48 × 38 × 20 cm · handle drop 18 cm',
    color: "Deep umber",
    colors: ["Deep umber", "Olive", "Sand"],
    description:
      "Our largest silhouette, built for weekenders and storytellers. The Nomad carries more than your things — it carries a week of memories.",
    bestseller: true,
    rating: 4.9,
    reviews: 112,
    artisan: { name: "Vijay Rana", village: "Nagpur, Maharashtra" },
    stock: 8,
  },
  {
    id: "dune-handwoven-clutch",
    name: "The Dune Handwoven Clutch",
    tagline: "Evening smalls, made slowly.",
    price: 2950,
    category: "clutches",
    collection: "woven-bags",
    image: img("p7-dune.jpg"),
    hoverImage: img("t15.jpg"),
    gallery: [img("p7-dune.jpg"), img("t2.jpg"), img("t11.jpg")],
    material: "Fine woven fiber & cotton lining",
    dimensions: '26 × 16 × 4 cm',
    color: "Desert sand",
    colors: ["Desert sand", "Terracotta", "Smoke"],
    description:
      "A sculptural little clutch in a fine-weave finish. The Dune catches light like a landscape and slips into any evening outfit.",
    isNew: true,
    rating: 4.7,
    reviews: 43,
    artisan: { name: "Farida Khatoon", village: "Bhuj, Gujarat" },
    stock: 16,
  },
  {
    id: "sol-woven-basket",
    name: "The Sol Woven Basket",
    tagline: "Handcrafted textures for your space.",
    price: 2450,
    category: "home",
    collection: "home-living",
    image: img("p8-sol.jpg"),
    hoverImage: img("t4.jpg"),
    gallery: [img("p8-sol.jpg"), img("t1.jpg"), img("t17.jpg")],
    material: "Natural palm & seagrass",
    dimensions: '30 × 32 cm · depth 30 cm',
    color: "Natural",
    colors: ["Natural", "Wheat", "Clay"],
    description:
      "The Sol hangs on a wall or holds a plant, a throw, or a small life of belongings. A quiet sculpture in natural fiber.",
    bestseller: true,
    rating: 4.8,
    reviews: 89,
    artisan: { name: "Anitha Kumar", village: "Pondicherry" },
    stock: 25,
  },
  {
    id: "river-lunch-basket",
    name: "The River Lunch Basket",
    tagline: "Picnics, remembered.",
    price: 3400,
    category: "baskets",
    collection: "market-baskets",
    image: img("p9-river.jpg"),
    hoverImage: img("t16.jpg"),
    gallery: [img("p9-river.jpg"), img("t2.jpg"), img("t9.jpg")],
    material: "Woven seagrass & wooden clasp",
    dimensions: '32 × 22 × 20 cm',
    color: "Honey",
    colors: ["Honey", "Natural", "Olive"],
    description:
      "A lidded basket inspired by slow riverbank afternoons. Carry it to the park, the beach, or simply to your window seat.",
    rating: 4.6,
    reviews: 38,
    artisan: { name: "Lakshmi Menon", village: "Kochi, Kerala" },
    stock: 12,
  },
  {
    id: "amber-tote",
    name: "The Amber Everyday Tote",
    tagline: "Warmth you can carry.",
    price: 2750,
    category: "totes",
    collection: "travel-totes",
    image: img("p10-amber.jpg"),
    hoverImage: img("t5.jpg"),
    gallery: [img("p10-amber.jpg"), img("t6.jpg"), img("t12.jpg")],
    material: "Upcycled jute & cotton",
    dimensions: '34 × 30 × 12 cm · strap drop 24 cm',
    color: "Amber",
    colors: ["Amber", "Olive", "Charcoal"],
    description:
      "Woven from upcycled jute in a warm amber tone, the Amber is our most sustainable tote — and one of our most loved.",
    badge: "New",
    isNew: true,
    rating: 4.8,
    reviews: 57,
    artisan: { name: "Sheela Rathore", village: "Jodhpur, Rajasthan" },
    stock: 20,
  },
  {
    id: "fern-wall-basket",
    name: "The Fern Wall Basket",
    tagline: "For walls that tell stories.",
    price: 1900,
    category: "home",
    collection: "home-living",
    image: img("p11-fern.jpg"),
    hoverImage: img("t1.jpg"),
    gallery: [img("p11-fern.jpg"), img("t2.jpg"), img("t17.jpg")],
    material: "Hand-coiled natural fiber",
    dimensions: 'Ø 40 cm · depth 14 cm',
    color: "Fern natural",
    colors: ["Fern natural", "Smoke", "Terracotta"],
    description:
      "Hand-coiled in slow spirals, the Fern turns an empty wall into a gallery of texture.",
    rating: 4.7,
    reviews: 32,
    artisan: { name: "Meera Kumari", village: "Hosur, Tamil Nadu" },
    stock: 15,
  },
  {
    id: "ember-pouch",
    name: "The Ember Pouch",
    tagline: "Little things, deeply made.",
    price: 1250,
    category: "accessories",
    collection: "woven-bags",
    image: img("p12-ember.jpg"),
    hoverImage: img("t15.jpg"),
    gallery: [img("p12-ember.jpg"), img("t13.jpg"), img("t11.jpg")],
    material: "Hand-embroidered cotton",
    dimensions: '18 × 13 × 2 cm',
    color: "Ember",
    colors: ["Ember", "Ivory", "Indigo"],
    description:
      "A hand-embroidered pouch for jewellery, keys, and the small treasures you keep close.",
    isNew: true,
    rating: 4.9,
    reviews: 47,
    artisan: { name: "Sana Parveen", village: "Lucknow, Uttar Pradesh" },
    stock: 30,
  },
  {
    id: "willow-basket-set",
    name: "The Willow Basket Set",
    tagline: "Storage with soul.",
    price: 5600,
    category: "home",
    collection: "home-living",
    image: img("p13-willow.jpg"),
    hoverImage: img("t2.jpg"),
    gallery: [img("p13-willow.jpg"), img("t1.jpg"), img("t4.jpg")],
    material: "Woven willow & palm",
    dimensions: 'Three pieces · Ø 36 / 30 / 24 cm',
    color: "Natural willow",
    colors: ["Natural willow", "Wheat"],
    description:
      "Three nesting baskets in natural willow — the kind of storage that makes a home feel like it was always meant to hold them.",
    rating: 4.8,
    reviews: 26,
    artisan: { name: "Kamla Devi", village: "Haridwar, Uttarakhand" },
    stock: 7,
  },
  {
    id: "indigo-weekender",
    name: "The Indigo Weekender",
    tagline: "A weekend, woven in indigo.",
    price: 4900,
    category: "bags",
    collection: "travel-totes",
    image: img("p14-indigo.jpg"),
    hoverImage: img("t8.jpg"),
    gallery: [img("p14-indigo.jpg"), img("t3.jpg"), img("t10.jpg")],
    material: "Indigo-dyed woven fiber",
    dimensions: '46 × 32 × 18 cm · handle drop 20 cm',
    color: "Indigo",
    colors: ["Indigo", "Ivory", "Clay"],
    description:
      "Dyed in natural indigo and woven in deep tones, the Indigo Weekender is our love letter to blue.",
    badge: "Limited",
    rating: 4.7,
    reviews: 41,
    artisan: { name: "Ramesh Chauhan", village: "Bagru, Rajasthan" },
    stock: 5,
  },
];

export const bestsellers = products.filter((p) => p.bestseller);
export const newArrivals = products.filter((p) => p.isNew);

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All Products" },
  { id: "bags", label: "Bags" },
  { id: "totes", label: "Totes" },
  { id: "baskets", label: "Baskets" },
  { id: "clutches", label: "Clutches" },
  { id: "accessories", label: "Accessories" },
  { id: "home", label: "Home" },
];

export const priceRanges = [
  { id: "all", label: "All prices", min: 0, max: Infinity },
  { id: "under3000", label: "Under ₹3,000", min: 0, max: 2999 },
  { id: "3000to5000", label: "₹3,000 – ₹5,000", min: 3000, max: 5000 },
  { id: "above5000", label: "Above ₹5,000", min: 5001, max: Infinity },
];

export const sortOptions = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "Newest" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
];

export const getProduct = (id: string) =>
  products.find((p) => p.id === id);

export const relatedProducts = (product: Product, count = 4) =>
  products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const score = (p: Product) =>
        (p.category === product.category ? 2 : 0) +
        (p.collection === product.collection ? 1 : 0);
      return score(b) - score(a);
    })
    .slice(0, count);
