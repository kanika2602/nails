
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'best-sellers' | 'new-arrivals' | 'all-designs' | 'custom-orders';
  images: string[];
  colors: string[];
  sizes: string[];
  shapes: string[];
  lengths: string[];
}

export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedShape: string;
  selectedLength: string;
  customizations?: {
    color?: string;
    initials?: string;
  };
}

export interface CustomDesign {
  baseShape: string;
  length: string;
  color: string;
  accents: string[];
  personalization: string;
  refImage?: string;
}

export enum Page {
  Home = 'home',
  Shop = 'shop',
  Product = 'product',
  CustomBuilder = 'custom-builder',
  Checkout = 'checkout',
  About = 'about',
  Contact = 'contact',
  Gallery = 'gallery'
}
interface ImportMetaEnv {
  readonly VITE_GEMINI_API_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
