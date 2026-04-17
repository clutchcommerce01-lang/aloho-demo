export interface Product {
  id: string;
  sku: string;
  name: string;
  description?: string | null;
  price: number;
  stock: number;
  inStock: boolean;
  category: string;
  material?: string | null;
  gender?: string | null;
  brand?: string | null;
  images: string[];
  slug: string;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  status: OrderStatus;
  total: number;
  subtotal: number;
  shipping: number;
  items: OrderItem[];
  paymentMethod?: string | null;
  trackingCode?: string | null;
  createdAt: Date;
  updatedAt: Date;
  address?: Address | null;
}

export interface OrderItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  price: number;
}

export type OrderStatus =
  | 'PENDING' | 'PAID' | 'PROCESSING'
  | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';

export interface Address {
  id: string;
  userId: string;
  name: string;
  street: string;
  city: string;
  province: string;
  zip: string;
  country: string;
  phone?: string | null;
  isDefault: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  content: string;
  image?: string | null;
  published: boolean;
  authorName: string;
  metaTitle?: string | null;
  metaDesc?: string | null;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Appointment {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: Date;
  time: string;
  notes?: string | null;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
  createdAt: Date;
}

export interface FilterState {
  category: string;
  brand: string;
  material: string;
  gender: string;
  minPrice: number;
  maxPrice: number;
  search: string;
  sort: 'price_asc' | 'price_desc' | 'name_asc' | 'newest';
}

export const SERVICES = [
  { id: 'optometria', label: 'Optometría y salud visual' },
  { id: 'optometria-pediatrica', label: 'Optometría pediátrica' },
  { id: 'control-miopia', label: 'Control de miopía' },
  { id: 'lentes-contacto', label: 'Adaptación de lentes de contacto' },
  { id: 'ambliopia', label: 'Tratamiento de ambliopía y estrabismo' },
  { id: 'problemas-aprendizaje', label: 'Problemas de aprendizaje relacionados con la visión' },
  { id: 'baja-vision', label: 'Baja visión' },
  { id: 'audiologia', label: 'Audiología' },
  { id: 'revision-general', label: 'Revisión general' },
];

export const CATEGORIES_MAP: Record<string, string> = {
  'Gafas graduadas': 'gafas-graduadas',
  'Gafas de sol': 'gafas-de-sol',
};

export const CATEGORIES_LABEL: Record<string, string> = {
  'gafas-graduadas': 'Gafas Graduadas',
  'gafas-de-sol': 'Gafas de Sol',
};
