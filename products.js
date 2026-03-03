const products = [
  {
    id: 1, name: "Midnight Oud", category: "Men", type: "Woody Oriental", price: 15000,
    image: "assets/midnight_oud_1772426426135.png",
    top: "Bergamot, Black Pepper", middle: "Oud, Rose", base: "Amber, Musk",
    description: "A bold, powerful, long-lasting fragrance for confident men."
  },
  {
    id: 2, name: "Royal Bloom", category: "Women", type: "Floral Sweet", price: 12500,
    image: "assets/royal_bloom_1772426459487.png",
    top: "Pear, Orange Blossom", middle: "Jasmine, Tuberose", base: "Vanilla, Sandalwood",
    description: "Elegant and graceful with a captivating floral aura."
  },
  {
    id: 3, name: "Velvet Desire", category: "Unisex", type: "Warm Spicy", price: 13500,
    image: "assets/velvet_desire_1772426478354.png",
    top: "Saffron, Citrus", middle: "Leather, Patchouli", base: "Amber, Musk",
    description: "A sensual and luxurious unisex scent for bold personalities."
  },
  {
    id: 4, name: "Ocean Mist", category: "Men", type: "Fresh Aquatic", price: 11000,
    image: "assets/ocean_mist_1772426493413.png",
    top: "Lemon, Mint", middle: "Marine Notes", base: "Cedarwood, Musk",
    description: "Fresh and energetic, perfect for daily wear."
  },
  {
    id: 5, name: "Pink Aura", category: "Women", type: "Fruity Floral", price: 11500,
    image: "assets/pink_aura_1772426508087.png",
    top: "Raspberry, Apple", middle: "Peony, Rose", base: "Vanilla, White Musk",
    description: "Soft, playful, and confidently feminine."
  }
];

// Helper to format currency
const formatPrice = (price) => "Rs. " + price.toLocaleString();
