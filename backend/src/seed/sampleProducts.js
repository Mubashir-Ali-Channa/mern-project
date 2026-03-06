const namesByCategory = {
  "Shalwar Kameez": [
    "Noor Embroidered Kameez Set",
    "Aangan Festive Kurta Set",
    "Mehfil Cotton Kameez",
    "Zarqa Classic Kurta Pajama",
    "Sahar Premium Eid Edit"
  ],
  "T-Shirts": [
    "Urban Basic Tee",
    "Oversized Street Tee",
    "Classic Crew Tee",
    "Vintage Wash Tee",
    "Graphic Drop Tee"
  ],
  Hoodies: [
    "Minimal Pullover Hoodie",
    "Zip-Up Fleece Hoodie",
    "Heavyweight Winter Hoodie",
    "Essential Comfort Hoodie",
    "Athletic Fit Hoodie"
  ],
  Pants: [
    "Slim Chino Pants",
    "Relaxed Cargo Pants",
    "Everyday Jogger Pants",
    "Formal Taper Pants",
    "Denim Utility Pants"
  ],
  Shirts: [
    "Oxford Button Shirt",
    "Linen Summer Shirt",
    "Checked Casual Shirt",
    "Stretch Office Shirt",
    "Denim Snap Shirt"
  ],
  Jackets: [
    "Bomber Street Jacket",
    "Puffer Warm Jacket",
    "Denim Layer Jacket",
    "Softshell Travel Jacket",
    "Varsity College Jacket"
  ]
};

const categoryImagePools = {
  "Shalwar Kameez": [
    "https://images.unsplash.com/photo-1583391733981-8491f5f7f0f8?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1610047402718-455f8e0d6760?auto=format&fit=crop&w=1200&q=80"
  ],
  "T-Shirts": [
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1200&q=80"
  ],
  Hoodies: [
    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1200&q=80"
  ],
  Pants: [
    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1602810316693-3667c854239a?auto=format&fit=crop&w=1200&q=80"
  ],
  Shirts: [
    "https://images.unsplash.com/photo-1484515991647-c5760fcecfc7?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1603251579431-8041402bdeda?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=1200&q=80"
  ],
  Jackets: [
    "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1527719327859-c6ce80353573?auto=format&fit=crop&w=1200&q=80"
  ]
};

const categoryColorPalettes = {
  "Shalwar Kameez": ["White", "Black", "Navy", "Charcoal"],
  "T-Shirts": ["Black", "White", "Navy", "Maroon"],
  Hoodies: ["Black", "Grey", "Olive", "Navy"],
  Pants: ["Khaki", "Navy", "Black", "Olive"],
  Shirts: ["White", "Sky Blue", "Navy", "Black"],
  Jackets: ["Black", "Navy", "Olive", "Brown"]
};

const categoryDescriptions = {
  "Shalwar Kameez": "A refined traditional silhouette with breathable fabric and clean tailoring for festive and everyday wear.",
  "T-Shirts": "A soft, durable tee built for daily comfort with a modern fit and clean finish.",
  Hoodies: "Warm fleece-backed hoodie designed for comfort, layering, and relaxed street-ready styling.",
  Pants: "Tailored everyday pants with balanced stretch, structure, and comfort for versatile wear.",
  Shirts: "A polished shirt with crisp construction and breathable fabric for smart casual or office looks.",
  Jackets: "A structured outer layer designed for warmth, durability, and confident everyday styling."
};

const reviewTemplates = [
  { name: "Ali Khan", rating: 5, comment: "Excellent quality and fit. Worth the price." },
  { name: "Sara Ahmed", rating: 4, comment: "Comfortable fabric and nice stitching." },
  { name: "Usman Tariq", rating: 4, comment: "Good for daily wear, color is accurate." },
  { name: "Ayesha Malik", rating: 5, comment: "Looks premium and feels durable." }
];

const getCategoryImages = (category, seed) => {
  const pool = categoryImagePools[category] || categoryImagePools["T-Shirts"];
  return [pool[seed % pool.length], pool[(seed + 1) % pool.length], pool[(seed + 2) % pool.length]];
};

const getDetailedDescription = (name, category) =>
  `${name} belongs to our ${category} collection and is tailored for reliable fit, clean lines, and long-lasting comfort.`;

let idx = 0;

export const sampleProducts = Object.entries(namesByCategory).flatMap(([category, names]) =>
  names.map((name, i) => {
    const basePrice = 25 + i * 8 + (category === "Jackets" ? 35 : category === "Hoodies" ? 20 : 0);
    const adjustedBase = category === "Shalwar Kameez" ? basePrice + 28 : basePrice;
    const price = Number(adjustedBase.toFixed(2));
    const hasDiscount = i % 2 === 0;
    const discountPrice = hasDiscount ? Number((price * 0.85).toFixed(2)) : null;
    const images = getCategoryImages(category, idx);
    const selectedReviews = reviewTemplates.slice(0, 2 + (i % 3));
    const avgRating =
      selectedReviews.reduce((sum, review) => sum + review.rating, 0) / selectedReviews.length;
    idx += 1;

    return {
      name,
      category,
      price,
      discountPrice,
      images,
      description: categoryDescriptions[category],
      detailedDescription: getDetailedDescription(name, category),
      sizes: ["S", "M", "L", "XL"],
      colors: categoryColorPalettes[category].slice(0, 2 + (i % 3)),
      countInStock: 8 + i * 3,
      rating: Number(avgRating.toFixed(1)),
      numReviews: selectedReviews.length,
      reviews: selectedReviews,
      isBestSeller: i % 4 === 0,
      isActive: true,
      createdAt: new Date(Date.now() - i * 86400000)
    };
  })
);
