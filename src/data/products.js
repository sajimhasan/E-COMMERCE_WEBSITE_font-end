// SotaSari clothing brand - mock product data
const CATEGORIES = ['New Arrivals', 'Best Sellers', 'Sale', 'Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Accessories'];

const COLORS = ['#1f2937', '#ffffff', '#ef4444', '#3b82f6', '#22c55e', '#eab308', '#ec4899', '#8b5cf6', '#f97316', '#64748b'];

export const products = [
  {
    id: 1,
    name: 'Silk Midi Dress',
    slug: 'silk-midi-dress',
    price: 129,
    originalPrice: 159,
    description: 'Elegant silk midi dress with a flattering fit. Perfect for brunch or evening occasions. Made from 100% mulberry silk with a soft, lustrous finish.',
    category: 'Dresses',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
    ],
    colors: ['#ec4899', '#1f2937', '#3b82f6'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.8,
    reviews: 124,
    onSale: true,
    discount: 19,
    featured: true,
    trending: true,
  },
  {
    id: 2,
    name: 'Oversized Linen Shirt',
    slug: 'oversized-linen-shirt',
    price: 79,
    description: 'Relaxed fit linen shirt in a versatile cut. Breathable and perfect for warm days. Pair with jeans or tailored pants.',
    category: 'Tops',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800',
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800',
    ],
    colors: ['#fef3c7', '#1f2937', '#64748b'],
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.6,
    reviews: 89,
    featured: true,
    trending: true,
  },
  {
    id: 3,
    name: 'High-Waist Wide Leg Trousers',
    slug: 'high-waist-wide-leg-trousers',
    price: 95,
    originalPrice: 120,
    description: 'Tailored wide-leg trousers with a high waist. Crease-resistant fabric for all-day comfort. A wardrobe essential.',
    category: 'Bottoms',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800',
    ],
    colors: ['#1f2937', '#64748b', '#fef3c7'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.7,
    reviews: 67,
    onSale: true,
    discount: 21,
    bestSeller: true,
  },
  {
    id: 4,
    name: 'Cashmere Blend Cardigan',
    slug: 'cashmere-blend-cardigan',
    price: 149,
    description: 'Luxurious cashmere blend cardigan. Soft, warm, and timeless. Ideal for layering in fall and winter.',
    category: 'Outerwear',
    images: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800',
    ],
    colors: ['#1f2937', '#78716c', '#fef3c7', '#ec4899'],
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.9,
    reviews: 203,
    bestSeller: true,
    featured: true,
  },
  {
    id: 5,
    name: 'Ribbed Crop Top',
    slug: 'ribbed-crop-top',
    price: 45,
    description: 'Stretch ribbed crop top. Comfortable and flattering. Available in multiple colors.',
    category: 'Tops',
    images: [
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800',
    ],
    colors: ['#1f2937', '#ef4444', '#ec4899', '#3b82f6', '#22c55e'],
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 4.5,
    reviews: 156,
    newArrival: true,
  },
  {
    id: 6,
    name: 'Midi Wrap Skirt',
    slug: 'midi-wrap-skirt',
    price: 68,
    description: 'Flowy midi wrap skirt with a side tie. Easy to style for work or weekend.',
    category: 'Bottoms',
    images: [
      'https://images.unsplash.com/photo-1583496661160-fb5886a0uj8?w=800',
      'https://images.unsplash.com/photo-1583496661160-fb5886a0uj8?w=800',
    ],
    colors: ['#1f2937', '#64748b', '#ec4899'],
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 4.6,
    reviews: 78,
  },
  {
    id: 7,
    name: 'Structured Blazer',
    slug: 'structured-blazer',
    price: 165,
    originalPrice: 199,
    description: 'Classic structured blazer with notch lapels. Lined for a polished look. A power piece for your wardrobe.',
    category: 'Outerwear',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800',
    ],
    colors: ['#1f2937', '#64748b', '#fef3c7'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.8,
    reviews: 112,
    onSale: true,
    discount: 17,
    bestSeller: true,
  },
  {
    id: 8,
    name: 'Cotton Poplin Shirt Dress',
    slug: 'cotton-poplin-shirt-dress',
    price: 88,
    description: 'Crisp cotton poplin shirt dress with button front. Belt included. Perfect for warm weather.',
    category: 'Dresses',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800',
    ],
    colors: ['#ffffff', '#fef3c7', '#1f2937'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.7,
    reviews: 94,
    newArrival: true,
  },
  {
    id: 9,
    name: 'Wool Blend Coat',
    slug: 'wool-blend-coat',
    price: 249,
    description: 'Warm wool blend coat with a clean silhouette. Double-breasted with horn buttons. Timeless winter essential.',
    category: 'Outerwear',
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800',
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800',
    ],
    colors: ['#1f2937', '#78716c', '#3b82f6'],
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.9,
    reviews: 87,
    featured: true,
  },
  {
    id: 10,
    name: 'Lace Trim Camisole',
    slug: 'lace-trim-camisole',
    price: 42,
    description: 'Delicate camisole with lace trim. Layer under blazers or wear on its own in summer.',
    category: 'Tops',
    images: [
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800',
    ],
    colors: ['#ffffff', '#1f2937', '#ec4899'],
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 4.4,
    reviews: 62,
  },
  {
    id: 11,
    name: 'Leather Crossbody Bag',
    slug: 'leather-crossbody-bag',
    price: 118,
    description: 'Compact leather crossbody with adjustable strap. Multiple pockets. Available in classic shades.',
    category: 'Accessories',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800',
    ],
    colors: ['#1f2937', '#78716c', '#ef4444'],
    sizes: ['One Size'],
    rating: 4.8,
    reviews: 145,
    bestSeller: true,
  },
  {
    id: 12,
    name: 'Linen Jumpsuit',
    slug: 'linen-jumpsuit',
    price: 135,
    originalPrice: 165,
    description: 'Effortless linen jumpsuit with a relaxed fit. Wide legs and adjustable straps. Summer staple.',
    category: 'Dresses',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
      'https://images.unsplash.com/photo-1583496661160-fb5886a0uj8?w=800',
    ],
    colors: ['#fef3c7', '#1f2937', '#64748b'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.6,
    reviews: 73,
    onSale: true,
    discount: 18,
    trending: true,
  },
];

// Reviews for product detail pages
export const productReviews = {
  1: [
    { id: 1, author: 'Sarah M.', rating: 5, date: '2024-01-15', text: 'Beautiful dress! The silk quality is amazing and it fits perfectly.' },
    { id: 2, author: 'Emma L.', rating: 4, date: '2024-01-10', text: 'Love the color and cut. Runs slightly large, consider sizing down.' },
  ],
  2: [
    { id: 1, author: 'Jess K.', rating: 5, date: '2024-01-12', text: 'My go-to shirt. So comfortable and looks great with everything.' },
  ],
  3: [
    { id: 1, author: 'Alex P.', rating: 5, date: '2024-01-08', text: 'Perfect work trousers. Great quality and flattering fit.' },
  ],
};

export function getProducts(filters = {}) {
  let result = [...products];
  if (filters.category) {
    result = result.filter(p => p.category === filters.category);
  }
  if (filters.minPrice != null) {
    result = result.filter(p => p.price >= filters.minPrice);
  }
  if (filters.maxPrice != null) {
    result = result.filter(p => p.price <= filters.maxPrice);
  }
  if (filters.size) {
    result = result.filter(p => p.sizes && p.sizes.includes(filters.size));
  }
  if (filters.color) {
    result = result.filter(p => p.colors && p.colors.includes(filters.color));
  }
  if (filters.sale) {
    result = result.filter(p => p.onSale);
  }
  if (filters.sort) {
    if (filters.sort === 'price-asc') result.sort((a, b) => a.price - b.price);
    else if (filters.sort === 'price-desc') result.sort((a, b) => b.price - a.price);
    else if (filters.sort === 'new') result.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
    else if (filters.sort === 'popular') result.sort((a, b) => (b.reviews || 0) - (a.reviews || 0));
  }
  return result;
}

export function getProductById(id) {
  return products.find(p => p.id === parseInt(id, 10));
}

export function getProductBySlug(slug) {
  return products.find(p => p.slug === slug);
}

export function getFeaturedProducts() {
  return products.filter(p => p.featured);
}

export function getTrendingProducts() {
  return products.filter(p => p.trending);
}

export function getRelatedProducts(productId, limit = 4) {
  const product = getProductById(productId);
  if (!product) return [];
  return products
    .filter(p => p.id !== productId && p.category === product.category)
    .slice(0, limit);
}

export { CATEGORIES, COLORS };
