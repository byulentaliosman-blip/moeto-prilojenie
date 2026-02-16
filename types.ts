
export type Language = 'bg' | 'en';

export interface Product {
  id: string;
  name: { bg: string; en: string };
  price: number;
  description: { bg: string; en: string };
  image: string;
  stock: 'In Stock' | 'Limited' | 'Out of Stock';
  stockLabel: { bg: string; en: string };
}

export interface NavItem {
  id: string;
  label: { bg: string; en: string };
}

export interface GalleryItem {
  id: number;
  url: string;
  title: { bg: string; en: string };
}
