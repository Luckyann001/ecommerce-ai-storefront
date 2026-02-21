export type ProductCategory = "apparel" | "accessories" | "home" | "tech";

export type ProductSpec = {
  label: string;
  value: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  rating: number;
  tags: string[];
  specs: ProductSpec[];
  images: string[];
};

export type CartItem = {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};
