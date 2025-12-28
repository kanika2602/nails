
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Ethereal Cloud Blush',
    price: 1499,
    description: 'A soft, dreamy transition of baby pink to white with subtle iridescent flakes. Perfect for a feminine, airy look.',
    category: 'best-sellers',
    images: [
      'https://images.unsplash.com/photo-1632345033839-23ef6e254898?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800'
    ],
    colors: ['Pink', 'White'],
    sizes: ['XS', 'S', 'M', 'L', 'Custom'],
    shapes: ['Almond', 'Coffin', 'Square'],
    lengths: ['Short', 'Medium', 'Long']
  },
  {
    id: '2',
    name: 'Midnight Velvet Gold',
    price: 1899,
    description: 'Deep navy velvet finish paired with hand-painted 24K gold foil accents. Statement nails for elegant evenings.',
    category: 'new-arrivals',
    images: [
      'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1522337360744-da4827010461?auto=format&fit=crop&q=80&w=800'
    ],
    colors: ['Navy', 'Gold'],
    sizes: ['XS', 'S', 'M', 'L', 'Custom'],
    shapes: ['Stiletto', 'Coffin'],
    lengths: ['Medium', 'Long', 'Extra Long']
  },
  {
    id: '3',
    name: 'Chrome Mermaid Shell',
    price: 1299,
    description: 'Chrome finish with 3D texture inspired by ocean shells. Shifts color beautifully in the light.',
    category: 'all-designs',
    images: ['https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=800'],
    colors: ['Pearl', 'Teal'],
    sizes: ['XS', 'S', 'M', 'L', 'Custom'],
    shapes: ['Almond', 'Oval'],
    lengths: ['Short', 'Medium']
  },
  {
    id: '4',
    name: 'Rose Gold Muse',
    price: 1650,
    description: 'Classy rose gold glitter ombré on a nude base. A favorite for wedding guests and brides alike.',
    category: 'best-sellers',
    images: ['https://images.unsplash.com/photo-1604902396830-aca29e19b067?auto=format&fit=crop&q=80&w=800'],
    colors: ['Nude', 'Rose Gold'],
    sizes: ['XS', 'S', 'M', 'L', 'Custom'],
    shapes: ['Square', 'Coffin'],
    lengths: ['Short', 'Medium']
  },
  {
    id: '5',
    name: 'Classic French Tips',
    price: 999,
    description: 'The timeless classic, handmade with precision for that salon look. Goes with absolutely everything.',
    category: 'all-designs',
    images: ['https://images.unsplash.com/photo-1610992015732-2449b0c26670?auto=format&fit=crop&q=80&w=800'],
    colors: ['White', 'Nude'],
    sizes: ['XS', 'S', 'M', 'L', 'Custom'],
    shapes: ['Almond', 'Square'],
    lengths: ['Short', 'Medium']
  },
  {
    id: '6',
    name: 'Celestial Night Sky',
    price: 2100,
    description: 'Hand-painted galaxy art with tiny stars and a moon charm. For the dreamers and night owls.',
    category: 'new-arrivals',
    images: ['https://images.unsplash.com/photo-1504198266287-1659872e6590?auto=format&fit=crop&q=80&w=800'],
    colors: ['Purple', 'Black', 'Silver'],
    sizes: ['XS', 'S', 'M', 'L', 'Custom'],
    shapes: ['Coffin', 'Stiletto'],
    lengths: ['Medium', 'Long']
  }
];

export const SHAPES = ['Almond', 'Coffin', 'Square', 'Stiletto', 'Oval'];
export const LENGTHS = ['Short', 'Medium', 'Long', 'Extra Long'];
export const COLORS = [
  { name: 'Dusty Rose', code: '#D4A5A5' },
  { name: 'Velvet Navy', code: '#2C3E50' },
  { name: 'Pure White', code: '#FFFFFF' },
  { name: 'Soft Nude', code: '#F5E6E0' },
  { name: 'Emerald Isle', code: '#2D5A27' },
  { name: 'Midnight Black', code: '#1A1A1A' }
];
