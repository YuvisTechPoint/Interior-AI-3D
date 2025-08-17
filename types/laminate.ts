export interface Laminate {
  id: string;
  name: string;
  brand: string;
  description: string;
  image: string;
  colors: string[];
  rating: number;
  price: number;
  catalogCode: string;
  features: string[];
  availability: 'In Stock' | 'Out of Stock' | 'Limited Stock';
} 