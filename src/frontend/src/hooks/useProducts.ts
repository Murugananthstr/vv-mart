import type { Category, Product } from "@/types/product";
import { useQuery } from "@tanstack/react-query";

// Static product catalogue — hydrated from real backend when available
const STATIC_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Turmeric Powder",
    priceRupees: 100,
    category: "Spices",
    description: "Pure, vibrant turmeric powder — 1 kg pack",
    image: "/assets/generated/turmeric-powder.dim_600x450.jpg",
  },
  {
    id: 2,
    name: "Ginger Powder",
    priceRupees: 100,
    category: "Spices",
    description: "Sun-dried ginger powder, finely ground — 1 kg pack",
    image: "/assets/generated/ginger-powder.dim_600x450.jpg",
  },
  {
    id: 3,
    name: "Basmati Rice",
    priceRupees: 180,
    category: "Staples",
    description: "Premium long-grain basmati rice — 5 kg bag",
    image: "/assets/generated/basmati-rice.dim_600x450.jpg",
  },
  {
    id: 4,
    name: "Toor Dal",
    priceRupees: 140,
    category: "Staples",
    description: "Clean, polished toor dal — 1 kg pack",
    image: "/assets/generated/toor-dal.dim_600x450.jpg",
  },
  {
    id: 5,
    name: "Coconut Oil",
    priceRupees: 220,
    category: "Household",
    description: "Cold-pressed, unrefined coconut oil — 500 ml bottle",
    image: "/assets/generated/coconut-oil.dim_600x450.jpg",
  },
  {
    id: 6,
    name: "Washing Powder",
    priceRupees: 60,
    category: "Household",
    description: "Heavy-duty fabric washing powder — 500 g pack",
    image: "/assets/generated/washing-powder.dim_600x450.jpg",
  },
];

export function useProducts() {
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => STATIC_PRODUCTS,
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useProductsByCategory(category: Category | null) {
  return useQuery<Product[]>({
    queryKey: ["products", "category", category],
    queryFn: async () => {
      if (!category) return STATIC_PRODUCTS;
      return STATIC_PRODUCTS.filter((p) => p.category === category);
    },
    staleTime: Number.POSITIVE_INFINITY,
  });
}
