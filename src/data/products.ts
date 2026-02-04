export type Size = 'single' | 'double' | 'queen' | 'king';
export type Category = 'medium' | 'soft' | 'extra-firm';
export type ProductType = 'mattress' | 'box-spring' | 'bed-frame';

export interface SubCategory {
  id: string;
  name: string;
  description: string;
}

export const subCategories: Record<Category, SubCategory[]> = {
  medium: [
    { id: 'bio-foam', name: 'Bio Foam', description: 'Eco-friendly organic foam for balanced support' },
    { id: 'bamboo-foam', name: 'Bamboo Foam', description: 'Natural bamboo-infused cooling foam' },
    { id: 'plumber-plus', name: 'Plumber+', description: 'Enhanced plush comfort with extra cushioning' },
  ],
  soft: [
    { id: 'cloud-soft', name: 'Cloud Soft', description: 'Ultra-soft pillow-top comfort' },
    { id: 'memory-plush', name: 'Memory Plush', description: 'Memory foam with plush top layer' },
    { id: 'silk-touch', name: 'Silk Touch', description: 'Silky smooth surface with gentle support' },
  ],
  'extra-firm': [
    { id: 'ortho-firm', name: 'Ortho Firm', description: 'Orthopedic support for back health' },
    { id: 'steel-core', name: 'Steel Core', description: 'Heavy-duty steel coil system' },
    { id: 'hybrid-firm', name: 'Hybrid Firm', description: 'Combination of foam and innerspring' },
  ],
};

export interface Product {
  id: string;
  name: string;
  type: ProductType;
  category?: Category;
  subCategory?: string;
  sizes: Size[];
  price: Record<Size, number>;
  image: string;
  description: string;
  features: string[];
  rating: number;
  reviews: number;
  badge?: string;
}

export const sizeLabels: Record<Size, string> = {
  single: 'Single (39" x 75")',
  double: 'Double (54" x 75")',
  queen: 'Queen (60" x 80")',
  king: 'King (76" x 80")',
};

export const products: Product[] = [
  // Medium - Bio Foam
  {
    id: 'bio-foam-mattress-1',
    name: 'EcoRest Bio Foam',
    type: 'mattress',
    category: 'medium',
    subCategory: 'bio-foam',
    sizes: ['single', 'double', 'queen', 'king'],
    price: { single: 599, double: 749, queen: 899, king: 1099 },
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800',
    description: 'Experience pure comfort with our eco-friendly bio foam mattress. Made from sustainable materials for a greener sleep.',
    features: ['100% Organic Materials', 'Hypoallergenic', '10-Year Warranty', 'Temperature Regulating'],
    rating: 4.8,
    reviews: 342,
    badge: 'Eco-Friendly',
  },
  // Medium - Bamboo Foam
  {
    id: 'bamboo-foam-mattress-1',
    name: 'ZenBamboo Comfort',
    type: 'mattress',
    category: 'medium',
    subCategory: 'bamboo-foam',
    sizes: ['single', 'double', 'queen', 'king'],
    price: { single: 699, double: 849, queen: 999, king: 1199 },
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
    description: 'Bamboo-infused memory foam for naturally cool and antibacterial sleep experience.',
    features: ['Bamboo Charcoal Infused', 'Natural Cooling', 'Anti-Bacterial', 'Motion Isolation'],
    rating: 4.9,
    reviews: 567,
    badge: 'Best Seller',
  },
  // Medium - Plumber+
  {
    id: 'plumber-plus-mattress-1',
    name: 'PlushMax Plumber+',
    type: 'mattress',
    category: 'medium',
    subCategory: 'plumber-plus',
    sizes: ['single', 'double', 'queen', 'king'],
    price: { single: 799, double: 949, queen: 1149, king: 1349 },
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
    description: 'Premium plush comfort with enhanced cushioning for the ultimate relaxation.',
    features: ['Extra Cushioning Layers', 'Pressure Relief', 'Edge Support', 'Breathable Design'],
    rating: 4.7,
    reviews: 289,
  },
  // Soft - Cloud Soft
  {
    id: 'cloud-soft-mattress-1',
    name: 'DreamCloud Ultra',
    type: 'mattress',
    category: 'soft',
    subCategory: 'cloud-soft',
    sizes: ['single', 'double', 'queen', 'king'],
    price: { single: 899, double: 1049, queen: 1249, king: 1499 },
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800',
    description: 'Sleep on clouds with our ultra-soft pillow-top mattress designed for ultimate comfort.',
    features: ['Pillow-Top Design', 'Plush Comfort Layer', 'Zero Motion Transfer', 'Luxury Feel'],
    rating: 4.9,
    reviews: 823,
    badge: 'Premium',
  },
  // Soft - Memory Plush
  {
    id: 'memory-plush-mattress-1',
    name: 'MemoryLux Plush',
    type: 'mattress',
    category: 'soft',
    subCategory: 'memory-plush',
    sizes: ['single', 'double', 'queen', 'king'],
    price: { single: 749, double: 899, queen: 1099, king: 1299 },
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
    description: 'Memory foam meets plush comfort for personalized support that adapts to your body.',
    features: ['Adaptive Memory Foam', 'Body Contouring', 'Spinal Alignment', 'Soft Touch Cover'],
    rating: 4.6,
    reviews: 456,
  },
  // Extra Firm - Ortho Firm
  {
    id: 'ortho-firm-mattress-1',
    name: 'OrthoMax Support',
    type: 'mattress',
    category: 'extra-firm',
    subCategory: 'ortho-firm',
    sizes: ['single', 'double', 'queen', 'king'],
    price: { single: 849, double: 999, queen: 1199, king: 1449 },
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800',
    description: 'Orthopedic-grade firmness for superior back support and posture improvement.',
    features: ['Orthopedic Design', 'Maximum Support', 'Back Pain Relief', 'Durable Construction'],
    rating: 4.8,
    reviews: 634,
    badge: 'Doctor Recommended',
  },
  // Extra Firm - Hybrid
  {
    id: 'hybrid-firm-mattress-1',
    name: 'HybridCore Firm',
    type: 'mattress',
    category: 'extra-firm',
    subCategory: 'hybrid-firm',
    sizes: ['single', 'double', 'queen', 'king'],
    price: { single: 999, double: 1199, queen: 1449, king: 1699 },
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
    description: 'The best of both worlds - innerspring support with memory foam comfort.',
    features: ['Pocket Coil System', 'Foam Comfort Layer', 'Superior Airflow', 'Heavy Duty Support'],
    rating: 4.7,
    reviews: 412,
  },
  // Box Springs
  {
    id: 'box-spring-standard',
    name: 'Classic Box Spring',
    type: 'box-spring',
    sizes: ['single', 'double', 'queen', 'king'],
    price: { single: 199, double: 249, queen: 299, king: 349 },
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
    description: 'Traditional box spring foundation for optimal mattress support and height.',
    features: ['Sturdy Wood Frame', 'Steel Grid Support', 'Fabric Covered', 'Easy Assembly'],
    rating: 4.5,
    reviews: 234,
  },
  {
    id: 'box-spring-low-profile',
    name: 'Low Profile Box Spring',
    type: 'box-spring',
    sizes: ['single', 'double', 'queen', 'king'],
    price: { single: 179, double: 229, queen: 279, king: 329 },
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800',
    description: 'Sleek low-profile foundation for a modern bed height.',
    features: ['5" Height', 'Modern Look', 'Strong Support', 'Noise-Free'],
    rating: 4.6,
    reviews: 187,
  },
  // Bed Frames
  {
    id: 'bed-frame-modern',
    name: 'Modern Platform Frame',
    type: 'bed-frame',
    sizes: ['single', 'double', 'queen', 'king'],
    price: { single: 299, double: 399, queen: 499, king: 599 },
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800',
    description: 'Sleek modern platform bed frame with built-in slat system - no box spring needed.',
    features: ['No Box Spring Needed', 'Under-Bed Storage', 'Sturdy Metal Frame', 'Minimalist Design'],
    rating: 4.7,
    reviews: 523,
    badge: 'Popular',
  },
  {
    id: 'bed-frame-upholstered',
    name: 'Luxury Upholstered Frame',
    type: 'bed-frame',
    sizes: ['single', 'double', 'queen', 'king'],
    price: { single: 449, double: 549, queen: 699, king: 849 },
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
    description: 'Elegant upholstered bed frame with tufted headboard for a luxury look.',
    features: ['Tufted Headboard', 'Premium Fabric', 'Solid Wood Legs', 'Classic Elegance'],
    rating: 4.9,
    reviews: 345,
    badge: 'Luxury',
  },
  {
    id: 'bed-frame-storage',
    name: 'Storage Platform Frame',
    type: 'bed-frame',
    sizes: ['double', 'queen', 'king'],
    price: { single: 0, double: 599, queen: 749, king: 899 },
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
    description: 'Maximize your space with built-in storage drawers for a clutter-free bedroom.',
    features: ['4 Storage Drawers', 'Space Saving', 'Easy Glide Mechanism', 'Contemporary Style'],
    rating: 4.8,
    reviews: 267,
  },
];

export const getProductsByType = (type: ProductType) => 
  products.filter(p => p.type === type);

export const getProductsByCategory = (category: Category) => 
  products.filter(p => p.category === category);

export const getProductById = (id: string) => 
  products.find(p => p.id === id);
