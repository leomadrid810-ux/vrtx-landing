export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  tag?: "NEW" | "LIMITED" | "BEST SELLER";
  colors: string[];
  sizes: string[];
  image: string;
  hoverImage: string;
}

export interface Category {
  id: string;
  label: string;
  count: string;
  image: string;
}

export interface LookbookShot {
  id: string;
  image: string;
  caption: string;
  season: string;
  span?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  qty: number;
}
