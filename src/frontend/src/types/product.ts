export type Category = "Spices" | "Staples" | "Household";

export interface Product {
  id: number;
  name: string;
  priceRupees: number;
  category: Category;
  description?: string;
  image?: string;
}
