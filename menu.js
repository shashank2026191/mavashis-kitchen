import { placeholder } from "./placeholder";

// ============================================================================
// MENU DATA — matches the restaurant's printed menu.
// ----------------------------------------------------------------------------
// This is the ONLY file you need to edit to change dish names, descriptions,
// prices, or categories. Prices are numbers in Indian Rupees (₹) — the UI
// formats them automatically, so just change the number.
//
// category must be one of:
// "thali" | "curries" | "tawa-fry" | "chicken" | "egg" | "sides"
// (used by the filter buttons on the Menu page)
// ============================================================================

const menu = [
  // ---- Signature Thalis ------------------------------------------------
  // Every thali includes: Curry, 2 Bhakri / 3 Chapati, Rice, Solkadhi, Sukka Jawla
  {
    id: "bangda-thali",
    name: "Bangda Thali",
    category: "thali",
    tags: ["fish"],
    badge: "Best Seller",
    description: "Bangda Fry + Kokani Fish Curry, with rice, bhakri/chapati, solkadhi and sukka jawla.",
    price: 249,
    image: placeholder("Bangda Thali", { tone: 2 }),
  },
  {
    id: "surmai-thali",
    name: "Surmai Thali",
    category: "thali",
    tags: ["fish"],
    badge: "Chef's Choice",
    description: "Surmai Fry + Kokani Fish Curry, with rice, bhakri/chapati, solkadhi and sukka jawla.",
    price: 299,
    image: placeholder("Surmai Thali", { tone: 0 }),
  },
  {
    id: "pomfret-thali",
    name: "Pomfret Thali",
    category: "thali",
    tags: ["fish"],
    badge: "Premium Choice",
    description: "Pomfret Fry + Kokani Fish Curry, with rice, bhakri/chapati, solkadhi and sukka jawla.",
    price: 349,
    image: placeholder("Pomfret Thali", { tone: 3 }),
  },
  {
    id: "kolambi-thali",
    name: "Kolambi Thali",
    category: "thali",
    tags: ["fish", "seafood"],
    description: "Kolambi (prawns) Fry + Kokani Fish Curry, with rice, bhakri/chapati, solkadhi and sukka jawla.",
    price: 299,
    image: placeholder("Kolambi Thali", { tone: 2 }),
  },
  {
    id: "chicken-thali",
    name: "Chicken Thali",
    category: "thali",
    tags: ["chicken"],
    description: "Chicken Curry with pieces, served with rice, bhakri/chapati, solkadhi and sukka jawla.",
    price: 199,
    image: placeholder("Chicken Thali", { tone: 0 }),
  },
  {
    id: "kokani-chicken-thali",
    name: "Spl. Kokani Chicken Thali",
    category: "thali",
    tags: ["chicken"],
    badge: "Chef's Special",
    description: "Chicken Sukka (Kokani spices) and Chicken Curry with pieces, served with rice, bhakri/chapati and solkadhi.",
    price: 249,
    image: placeholder("Kokani Chicken Thali", { tone: 3 }),
  },

  // ---- Kokani Curries -----------------------------------------------------
  {
    id: "bangda-masala",
    name: "Bangda Masala",
    category: "curries",
    tags: ["fish"],
    description: "Mackerel simmered in a traditional Kokani coconut-based curry.",
    price: 140,
    image: placeholder("Bangda Masala", { tone: 2 }),
  },
  {
    id: "surmai-masala",
    name: "Surmai Masala",
    category: "curries",
    tags: ["fish"],
    description: "King fish cooked in home-style Kokani masala curry.",
    price: 179,
    image: placeholder("Surmai Masala", { tone: 0 }),
  },
  {
    id: "pomfret-masala",
    name: "Pomfret Masala",
    category: "curries",
    tags: ["fish"],
    description: "Pomfret cooked in a rich, coconut-forward Kokani curry.",
    price: 199,
    image: placeholder("Pomfret Masala", { tone: 3 }),
  },
  {
    id: "kolambi-masala",
    name: "Kolambi Masala",
    category: "curries",
    tags: ["fish", "seafood"],
    description: "Prawns simmered in a spiced Kokani coconut curry.",
    price: 179,
    image: placeholder("Kolambi Masala", { tone: 2 }),
  },

  // ---- Signature Tawa Fry ---------------------------------------------------
  // Marinated with simple garcha masala, tawa fried with garlic & curry leaves
  {
    id: "bangda-fry",
    name: "Bangda Fry",
    category: "tawa-fry",
    tags: ["fish"],
    description: "Mackerel marinated in garcha masala and tawa fried with garlic and curry leaves.",
    price: 89,
    image: placeholder("Bangda Fry", { tone: 0 }),
  },
  {
    id: "surmai-fry-regular",
    name: "Surmai Fry (Regular)",
    category: "tawa-fry",
    tags: ["fish"],
    description: "King fish, tawa fried the traditional Kokani way.",
    price: 140,
    image: placeholder("Surmai Fry", { tone: 2 }),
  },
  {
    id: "surmai-fry-large",
    name: "Surmai Fry (Large)",
    category: "tawa-fry",
    tags: ["fish"],
    description: "A larger cut of king fish, tawa fried with garlic and curry leaves.",
    price: 199,
    image: placeholder("Surmai Fry Large", { tone: 3 }),
  },
  {
    id: "pomfret-fry-regular",
    name: "Pomfret Fry (Regular)",
    category: "tawa-fry",
    tags: ["fish"],
    description: "Pomfret marinated and tawa fried to a crisp golden finish.",
    price: 149,
    image: placeholder("Pomfret Fry", { tone: 0 }),
  },
  {
    id: "pomfret-fry-large",
    name: "Pomfret Fry (Large)",
    category: "tawa-fry",
    tags: ["fish"],
    description: "A larger cut of pomfret, tawa fried with garlic and curry leaves.",
    price: 199,
    image: placeholder("Pomfret Fry Large", { tone: 2 }),
  },
  {
    id: "kolambi-fry",
    name: "Kolambi Fry",
    category: "tawa-fry",
    tags: ["fish", "seafood"],
    description: "Prawns marinated in garcha masala and tawa fried fresh to order.",
    price: 140,
    image: placeholder("Kolambi Fry", { tone: 3 }),
  },
  {
    id: "bombil-tawa-fry",
    name: "Bombil Tawa Fry",
    category: "tawa-fry",
    tags: ["fish", "seafood"],
    description: "Bombay duck, tawa fried with garlic and curry leaves till crisp.",
    price: 149,
    image: placeholder("Bombil Tawa Fry", { tone: 0 }),
  },

  // ---- Chicken Specials -----------------------------------------------------
  {
    id: "chicken-tawa-fry",
    name: "Chicken Tawa Fry",
    category: "chicken",
    tags: ["chicken"],
    description: "Chicken marinated and tawa fried with garlic and curry leaves.",
    price: 130,
    image: placeholder("Chicken Tawa Fry", { tone: 2 }),
  },
  {
    id: "chicken-sukka",
    name: "Chicken Sukka",
    category: "chicken",
    tags: ["chicken"],
    badge: "Chef's Special",
    description: "Dry chicken preparation in classic Kokani spices.",
    price: 150,
    image: placeholder("Chicken Sukka", { tone: 3 }),
  },
  {
    id: "chicken-liver-pota-fry",
    name: "Chicken Liver Pota Fry",
    category: "chicken",
    tags: ["chicken"],
    description: "Chicken liver and gizzard, fried Kokani-style with home masala.",
    price: 120,
    image: placeholder("Chicken Liver Fry", { tone: 0 }),
  },
  {
    id: "chicken-masala",
    name: "Chicken Masala",
    category: "chicken",
    tags: ["chicken"],
    description: "Chicken curry cooked in a rich, home-style masala gravy.",
    price: 150,
    image: placeholder("Chicken Masala", { tone: 2 }),
  },

  // ---- Egg Specials -----------------------------------------------------------
  {
    id: "egg-omelette-pav",
    name: "Egg Omelette Pav",
    category: "egg",
    tags: ["egg"],
    description: "Classic spiced omelette served with soft pav.",
    price: 60,
    image: placeholder("Egg Omelette Pav", { tone: 0 }),
  },
  {
    id: "egg-bhurji-pav",
    name: "Egg Bhurji Pav",
    category: "egg",
    tags: ["egg"],
    description: "Spiced scrambled egg bhurji served with pav.",
    price: 70,
    image: placeholder("Egg Bhurji Pav", { tone: 3 }),
  },
  {
    id: "egg-masala",
    name: "Egg Masala",
    category: "egg",
    tags: ["egg"],
    description: "Boiled eggs simmered in a home-style masala curry.",
    price: 120,
    image: placeholder("Egg Masala", { tone: 2 }),
  },

  // ---- Rice, Breads & Sides ---------------------------------------------------
  {
    id: "chapati",
    name: "Chapati",
    category: "sides",
    tags: ["veg"],
    description: "Soft, hand-rolled wheat chapati, made fresh to order.",
    price: 15,
    image: placeholder("Chapati", { tone: 0 }),
  },
  {
    id: "bhakri",
    name: "Bhakri",
    category: "sides",
    tags: ["veg"],
    description: "Hand-patted jowar or bajra flatbread, roasted fresh on request.",
    price: 25,
    image: placeholder("Bhakri", { tone: 2 }),
  },
  {
    id: "rice-plate",
    name: "Rice Plate",
    category: "sides",
    tags: ["veg"],
    description: "Simple steamed rice, the base for every home-style meal.",
    price: 50,
    image: placeholder("Rice Plate", { tone: 3 }),
  },
  {
    id: "jeera-rice",
    name: "Jeera Rice",
    category: "sides",
    tags: ["veg"],
    description: "Steamed rice tempered with cumin seeds.",
    price: 70,
    image: placeholder("Jeera Rice", { tone: 0 }),
  },
  {
    id: "extra-curry",
    name: "Extra Curry",
    category: "sides",
    tags: ["veg"],
    description: "An extra portion of the day's curry.",
    price: 40,
    image: placeholder("Extra Curry", { tone: 2 }),
  },
  {
    id: "solkadhi",
    name: "Solkadhi",
    category: "sides",
    tags: ["veg"],
    description: "Cooling kokum and coconut milk digestif, served chilled after the meal.",
    price: 40,
    image: placeholder("Solkadhi", { tone: 3 }),
  },
  {
    id: "chaas-taak",
    name: "Chaas / Taak",
    category: "sides",
    tags: ["veg"],
    description: "Spiced buttermilk, served chilled.",
    price: 40,
    image: placeholder("Chaas Taak", { tone: 0 }),
  },
];

export default menu;

export const categories = [
  { id: "all", label: "All" },
  { id: "thali", label: "Thali" },
  { id: "curries", label: "Kokani Curries" },
  { id: "tawa-fry", label: "Tawa Fry" },
  { id: "chicken", label: "Chicken" },
  { id: "egg", label: "Egg" },
  { id: "sides", label: "Rice, Breads & Sides" },
];

// A curated subset shown on the Home page "Featured Dishes" section.
export const featuredIds = [
  "bangda-thali",
  "surmai-thali",
  "pomfret-thali",
  "kolambi-thali",
  "kokani-chicken-thali",
  "chicken-sukka",
  "surmai-fry-large",
  "pomfret-fry-large",
  "bhakri",
  "solkadhi",
];
