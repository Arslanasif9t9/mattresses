export type Category = 'engine' | 'bumper' | 'headlight' | 'steering-wheel' | 'brake-pad' | 'tyre';

export interface SubCategory {
  id: string;
  name: string;
  description: string;
}

export const categoryLabels: Record<Category, string> = {
  engine: 'Engine Parts',
  bumper: 'Bumpers',
  headlight: 'Headlights',
  'steering-wheel': 'Steering Wheels',
  'brake-pad': 'Brake Pads',
  tyre: 'Tyres',
};

export const subCategories: Record<Category, SubCategory[]> = {
  engine: [
    { id: 'turbo', name: 'Turbochargers', description: 'High-performance turbo systems' },
    { id: 'exhaust', name: 'Exhaust Systems', description: 'Performance exhaust manifolds & pipes' },
    { id: 'intake', name: 'Air Intake', description: 'Cold air intake & filters' },
    { id: 'gasket', name: 'Gaskets & Seals', description: 'Engine gaskets and oil seals' },
  ],
  bumper: [
    { id: 'front-bumper', name: 'Front Bumpers', description: 'OEM & aftermarket front bumpers' },
    { id: 'rear-bumper', name: 'Rear Bumpers', description: 'OEM & aftermarket rear bumpers' },
    { id: 'bumper-guard', name: 'Bumper Guards', description: 'Protective bumper guards & covers' },
  ],
  headlight: [
    { id: 'led', name: 'LED Headlights', description: 'Ultra-bright LED headlight kits' },
    { id: 'hid', name: 'HID/Xenon', description: 'High-intensity discharge headlights' },
    { id: 'halogen', name: 'Halogen', description: 'Standard halogen replacement bulbs' },
    { id: 'fog-light', name: 'Fog Lights', description: 'Fog & driving lights' },
  ],
  'steering-wheel': [
    { id: 'sport', name: 'Sport Steering', description: 'Racing & sport steering wheels' },
    { id: 'leather', name: 'Leather Wrapped', description: 'Premium leather steering wheels' },
    { id: 'oem', name: 'OEM Replacement', description: 'Factory-spec replacement wheels' },
  ],
  'brake-pad': [
    { id: 'ceramic', name: 'Ceramic Pads', description: 'Low-dust ceramic brake pads' },
    { id: 'semi-metallic', name: 'Semi-Metallic', description: 'Heavy-duty semi-metallic pads' },
    { id: 'organic', name: 'Organic Pads', description: 'Quiet organic brake pads' },
    { id: 'rotor', name: 'Rotors & Discs', description: 'Drilled & slotted brake rotors' },
  ],
  tyre: [
    { id: 'all-season', name: 'All-Season', description: 'Year-round performance tyres' },
    { id: 'winter', name: 'Winter Tyres', description: 'Snow & ice grip tyres' },
    { id: 'performance', name: 'Performance', description: 'High-speed performance tyres' },
    { id: 'off-road', name: 'Off-Road', description: 'All-terrain & mud tyres' },
  ],
};

export type VehicleType = 'sedan' | 'suv' | 'truck' | 'sports' | 'universal';
export type Brand = 'toyota' | 'honda' | 'ford' | 'bmw' | 'universal';

export interface Product {
  id: string;
  name: string;
  category: Category;
  subCategory?: string;
  vehicleType: VehicleType;
  brand: Brand;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  features: string[];
  rating: number;
  reviews: number;
  badge?: string;
  inStock: boolean;
}

export const vehicleTypeLabels: Record<VehicleType, string> = {
  sedan: 'Sedan',
  suv: 'SUV',
  truck: 'Truck',
  sports: 'Sports Car',
  universal: 'Universal Fit',
};

export const brandLabels: Record<Brand, string> = {
  toyota: 'Toyota',
  honda: 'Honda',
  ford: 'Ford',
  bmw: 'BMW',
  universal: 'Universal',
};

export const products: Product[] = [
  // Engine Parts
  {
    id: 'turbo-kit-pro',
    name: 'TurboMax Pro Kit',
    category: 'engine',
    subCategory: 'turbo',
    vehicleType: 'sports',
    brand: 'universal',
    price: 1299,
    originalPrice: 1599,
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800',
    description: 'High-performance turbocharger kit with intercooler. Adds up to 150HP to your engine.',
    features: ['Ball Bearing Turbo', 'Intercooler Included', 'BOV Included', 'Universal Fitment'],
    rating: 4.9,
    reviews: 234,
    badge: 'Best Seller',
    inStock: true,
  },
  {
    id: 'cold-air-intake',
    name: 'StormFlow Cold Air Intake',
    category: 'engine',
    subCategory: 'intake',
    vehicleType: 'universal',
    brand: 'universal',
    price: 189,
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800',
    description: 'Increase horsepower and throttle response with our high-flow cold air intake system.',
    features: ['Washable Filter', '+15HP Gain', 'Easy Install', 'Lifetime Warranty'],
    rating: 4.7,
    reviews: 567,
    inStock: true,
  },
  {
    id: 'exhaust-system-titanium',
    name: 'Titan Exhaust System',
    category: 'engine',
    subCategory: 'exhaust',
    vehicleType: 'sports',
    brand: 'universal',
    price: 899,
    originalPrice: 1099,
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800',
    description: 'Titanium cat-back exhaust system. Aggressive sound with performance gains.',
    features: ['Titanium Construction', 'Weight Savings', 'Deep Tone', 'Bolt-On Install'],
    rating: 4.8,
    reviews: 189,
    badge: 'Premium',
    inStock: true,
  },
  {
    id: 'engine-gasket-kit',
    name: 'Complete Gasket Set',
    category: 'engine',
    subCategory: 'gasket',
    vehicleType: 'universal',
    brand: 'toyota',
    price: 79,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800',
    description: 'Complete engine gasket kit for full rebuild. OEM quality materials.',
    features: ['Full Engine Set', 'OEM Spec', 'Heat Resistant', 'Toyota Compatible'],
    rating: 4.5,
    reviews: 312,
    inStock: true,
  },
  // Bumpers
  {
    id: 'front-bumper-sport',
    name: 'AeroEdge Sport Bumper',
    category: 'bumper',
    subCategory: 'front-bumper',
    vehicleType: 'sedan',
    brand: 'universal',
    price: 449,
    originalPrice: 549,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
    description: 'Aggressive sport-style front bumper with integrated lip and fog light housings.',
    features: ['FRP Construction', 'Fog Light Ready', 'Splitter Included', 'Primer Finish'],
    rating: 4.6,
    reviews: 145,
    badge: 'Hot Deal',
    inStock: true,
  },
  {
    id: 'rear-bumper-diffuser',
    name: 'RearGuard Diffuser Bumper',
    category: 'bumper',
    subCategory: 'rear-bumper',
    vehicleType: 'sedan',
    brand: 'universal',
    price: 389,
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800',
    description: 'Rear bumper with built-in diffuser for improved aerodynamics and sporty looks.',
    features: ['Diffuser Design', 'ABS Plastic', 'Easy Install', 'Exhaust Cutouts'],
    rating: 4.4,
    reviews: 98,
    inStock: true,
  },
  {
    id: 'bumper-guard-chrome',
    name: 'ChromeShield Guard',
    category: 'bumper',
    subCategory: 'bumper-guard',
    vehicleType: 'truck',
    brand: 'ford',
    price: 199,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0abb?w=800',
    description: 'Heavy-duty chrome bumper guard for trucks. Protects against minor impacts.',
    features: ['Stainless Steel', 'Chrome Finish', 'No-Drill Mount', 'Ford Compatible'],
    rating: 4.7,
    reviews: 234,
    inStock: true,
  },
  // Headlights
  {
    id: 'led-headlight-pro',
    name: 'LumiPro LED Kit',
    category: 'headlight',
    subCategory: 'led',
    vehicleType: 'universal',
    brand: 'universal',
    price: 149,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800',
    description: '20000 lumen LED headlight conversion kit. Crystal-clear visibility at night.',
    features: ['20000 Lumens', '6000K White', 'Canbus Ready', 'Plug & Play'],
    rating: 4.8,
    reviews: 892,
    badge: 'Top Rated',
    inStock: true,
  },
  {
    id: 'hid-xenon-kit',
    name: 'XenonBlast HID Kit',
    category: 'headlight',
    subCategory: 'hid',
    vehicleType: 'universal',
    brand: 'universal',
    price: 119,
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800',
    description: '55W HID xenon conversion kit with slim ballasts. Superior road illumination.',
    features: ['55W Power', 'Slim Ballast', 'Quick Start', 'UV Protection'],
    rating: 4.5,
    reviews: 456,
    inStock: true,
  },
  {
    id: 'fog-light-yellow',
    name: 'AmberStorm Fog Lights',
    category: 'headlight',
    subCategory: 'fog-light',
    vehicleType: 'suv',
    brand: 'universal',
    price: 89,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800',
    description: 'Amber LED fog lights for maximum visibility in rain, fog, and snow.',
    features: ['3000K Amber', 'IP68 Waterproof', 'SAE Approved', 'Wiring Included'],
    rating: 4.6,
    reviews: 324,
    inStock: true,
  },
  // Steering Wheels
  {
    id: 'sport-steering-carbon',
    name: 'CarbonGrip Racing Wheel',
    category: 'steering-wheel',
    subCategory: 'sport',
    vehicleType: 'sports',
    brand: 'universal',
    price: 349,
    originalPrice: 429,
    image: 'https://images.unsplash.com/photo-1547744152-14d985cb937f?w=800',
    description: 'Carbon fiber flat-bottom racing steering wheel with quick-release hub.',
    features: ['Carbon Fiber', 'Flat Bottom', 'Quick Release', 'Suede Grip'],
    rating: 4.9,
    reviews: 167,
    badge: 'Premium',
    inStock: true,
  },
  {
    id: 'leather-steering-luxury',
    name: 'LuxeTouch Leather Wheel',
    category: 'steering-wheel',
    subCategory: 'leather',
    vehicleType: 'sedan',
    brand: 'bmw',
    price: 279,
    image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800',
    description: 'Premium hand-stitched Italian leather steering wheel for luxury feel.',
    features: ['Italian Leather', 'Hand Stitched', 'Heated Option', 'BMW Compatible'],
    rating: 4.7,
    reviews: 203,
    inStock: true,
  },
  // Brake Pads
  {
    id: 'ceramic-brake-pro',
    name: 'StopForce Ceramic Pads',
    category: 'brake-pad',
    subCategory: 'ceramic',
    vehicleType: 'universal',
    brand: 'universal',
    price: 69,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800',
    description: 'Low-dust ceramic brake pads for quiet, clean stopping power.',
    features: ['Low Dust', 'Quiet Operation', 'Long Life', 'Anti-Squeal Shims'],
    rating: 4.8,
    reviews: 1023,
    badge: 'Best Seller',
    inStock: true,
  },
  {
    id: 'drilled-rotors-set',
    name: 'DrillTech Rotor Set',
    category: 'brake-pad',
    subCategory: 'rotor',
    vehicleType: 'universal',
    brand: 'universal',
    price: 189,
    originalPrice: 239,
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800',
    description: 'Cross-drilled and slotted performance brake rotors. Better heat dissipation.',
    features: ['Drilled & Slotted', 'G3000 Cast Iron', 'Zinc Coated', 'Pair Included'],
    rating: 4.7,
    reviews: 678,
    inStock: true,
  },
  {
    id: 'semi-metallic-heavy',
    name: 'IronGrip Heavy-Duty Pads',
    category: 'brake-pad',
    subCategory: 'semi-metallic',
    vehicleType: 'truck',
    brand: 'ford',
    price: 89,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0abb?w=800',
    description: 'Heavy-duty semi-metallic brake pads designed for trucks and towing.',
    features: ['Heavy-Duty', 'Tow Rated', 'High Heat Tolerance', 'Ford F-150 Fit'],
    rating: 4.6,
    reviews: 445,
    inStock: true,
  },
  // Tyres
  {
    id: 'all-season-touring',
    name: 'RoadMaster All-Season',
    category: 'tyre',
    subCategory: 'all-season',
    vehicleType: 'sedan',
    brand: 'universal',
    price: 129,
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800',
    description: 'Premium all-season touring tyre with 80,000km tread warranty.',
    features: ['80,000km Warranty', 'Wet Grip A-Rated', 'Low Noise', 'Fuel Efficient'],
    rating: 4.7,
    reviews: 1245,
    badge: 'Popular',
    inStock: true,
  },
  {
    id: 'winter-tyre-studless',
    name: 'ArcticGrip Winter Tyre',
    category: 'tyre',
    subCategory: 'winter',
    vehicleType: 'suv',
    brand: 'universal',
    price: 169,
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800',
    description: 'Studless winter tyre with advanced ice-grip compound. BC winter approved.',
    features: ['Mountain Snowflake', 'Ice Compound', 'Studdable', 'Vancouver Winters'],
    rating: 4.9,
    reviews: 567,
    badge: 'Winter Ready',
    inStock: true,
  },
  {
    id: 'performance-tyre-ultra',
    name: 'SpeedHawk Ultra Performance',
    category: 'tyre',
    subCategory: 'performance',
    vehicleType: 'sports',
    brand: 'universal',
    price: 249,
    originalPrice: 299,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
    description: 'Ultra-high performance summer tyre. Maximum grip for spirited driving.',
    features: ['AA Wet Grip', '300 Treadwear', 'Reinforced Sidewall', 'Track Capable'],
    rating: 4.8,
    reviews: 334,
    inStock: true,
  },
  {
    id: 'off-road-at',
    name: 'TrailBlazer All-Terrain',
    category: 'tyre',
    subCategory: 'off-road',
    vehicleType: 'truck',
    brand: 'universal',
    price: 199,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0abb?w=800',
    description: 'Aggressive all-terrain tyre for on and off-road adventures.',
    features: ['All-Terrain', 'Mud & Snow Rated', 'Chip Resistant', 'LT Rated'],
    rating: 4.6,
    reviews: 456,
    inStock: true,
  },
];

export const getProductsByCategory = (category: Category) =>
  products.filter(p => p.category === category);

export const getProductById = (id: string) =>
  products.find(p => p.id === id);

export const priceRanges = [
  { id: 'under-100', label: 'Under $100', min: 0, max: 100 },
  { id: '100-300', label: '$100 - $300', min: 100, max: 300 },
  { id: '300-500', label: '$300 - $500', min: 300, max: 500 },
  { id: '500-plus', label: '$500+', min: 500, max: Infinity },
];
