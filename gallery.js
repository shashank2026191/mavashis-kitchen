import { placeholder } from "./placeholder";

// ============================================================================
// GALLERY DATA
// ----------------------------------------------------------------------------
// category must be one of: "food" | "thali" | "seafood" | "specials" | "restaurant"
// Replace the `image` field with a real photo import once available — see
// src/data/placeholder.js for instructions.
// ============================================================================

const gallery = [
  { id: "g1", category: "thali", title: "Bangda Thali", image: placeholder("Bangda Thali", { tone: 2, w: 900, h: 700 }) },
  { id: "g2", category: "thali", title: "Surmai Thali", image: placeholder("Surmai Thali", { tone: 0, w: 900, h: 700 }) },
  { id: "g3", category: "thali", title: "Pomfret Thali", image: placeholder("Pomfret Thali", { tone: 3, w: 900, h: 700 }) },
  { id: "g4", category: "thali", title: "Kokani Chicken Thali", image: placeholder("Kokani Chicken Thali", { tone: 2, w: 900, h: 700 }) },
  { id: "g5", category: "seafood", title: "Surmai Fry", image: placeholder("Surmai Fry", { tone: 0, w: 900, h: 700 }) },
  { id: "g6", category: "seafood", title: "Kolambi Fry", image: placeholder("Kolambi Fry", { tone: 3, w: 900, h: 700 }) },
  { id: "g7", category: "seafood", title: "Bombil Tawa Fry", image: placeholder("Bombil Tawa Fry", { tone: 0, w: 900, h: 700 }) },
  { id: "g8", category: "specials", title: "Kokani Curries", image: placeholder("Kokani Curries", { tone: 2, w: 900, h: 700 }) },
  { id: "g9", category: "specials", title: "Chicken Sukka", image: placeholder("Chicken Sukka", { tone: 3, w: 900, h: 700 }) },
  { id: "g10", category: "specials", title: "Solkadhi", image: placeholder("Solkadhi", { tone: 0, w: 900, h: 700 }) },
  { id: "g11", category: "food", title: "Home-style Thali Spread", image: placeholder("Thali Spread", { tone: 2, w: 900, h: 700 }) },
  { id: "g12", category: "food", title: "Fresh Bhakri & Chapati", image: placeholder("Fresh Bhakri", { tone: 3, w: 900, h: 700 }) },
  { id: "g13", category: "restaurant", title: "Mavshi's Kitchen Interior", image: placeholder("Restaurant Interior", { tone: 0, w: 900, h: 700 }) },
  { id: "g14", category: "restaurant", title: "Our Kitchen", image: placeholder("Our Kitchen", { tone: 2, w: 900, h: 700 }) },
];

export default gallery;

export const galleryCategories = [
  { id: "all", label: "All" },
  { id: "food", label: "Food" },
  { id: "thali", label: "Thali" },
  { id: "seafood", label: "Seafood" },
  { id: "specials", label: "Maharashtrian Specials" },
  { id: "restaurant", label: "Restaurant" },
];
