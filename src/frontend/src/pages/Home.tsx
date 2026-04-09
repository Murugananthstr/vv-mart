import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useProducts, useProductsByCategory } from "@/hooks/useProducts";
import type { Category } from "@/types/product";
import { motion } from "motion/react";
import { useState } from "react";

const CATEGORIES: { label: string; value: Category | null }[] = [
  { label: "All", value: null },
  { label: "Spices", value: "Spices" },
  { label: "Staples", value: "Staples" },
  { label: "Household", value: "Household" },
];

function ProductCardSkeleton() {
  return (
    <div className="bg-card rounded-lg overflow-hidden border border-border">
      <Skeleton className="w-full aspect-[4/3]" />
      <div className="p-4 space-y-2">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-6 w-1/4 mt-2" />
      </div>
    </div>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const { data: allProducts, isLoading } = useProducts();
  const { data: filteredProducts } = useProductsByCategory(activeCategory);

  const products = activeCategory ? filteredProducts : allProducts;

  return (
    <>
      {/* Hero */}
      <section
        id="home"
        className="bg-primary text-primary-foreground py-20 px-4"
        data-ocid="hero-section"
      >
        <div className="container mx-auto text-center">
          <motion.h1
            className="font-display text-5xl md:text-7xl font-bold mb-4 tracking-tight"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            VV Mart
          </motion.h1>
          <motion.p
            className="font-body text-lg md:text-xl opacity-85 max-w-md mx-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          >
            Your neighbourhood general store in Sembakkam
          </motion.p>
        </div>
      </section>

      {/* Products */}
      <section
        id="products"
        className="py-16 px-4 bg-background"
        data-ocid="products-section"
      >
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-2">
              Our Products
            </h2>
            <p className="font-body text-muted-foreground text-sm max-w-sm mx-auto">
              Fresh stock, fair prices — everyday essentials for every home
            </p>
          </motion.div>

          {/* Category filters */}
          <div
            className="flex flex-wrap justify-center gap-2 mb-10"
            data-ocid="category-filters"
          >
            {CATEGORIES.map(({ label, value }) => (
              <button
                type="button"
                key={label}
                onClick={() => setActiveCategory(value)}
                className={`px-5 py-2 rounded-full font-body text-sm border transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  activeCategory === value
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-muted-foreground border-border hover:text-foreground hover:bg-secondary"
                }`}
                data-ocid={`filter-${label.toLowerCase()}`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Product grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => (
                <ProductCardSkeleton key={k} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(products ?? []).map((product, index) => (
                <motion.article
                  key={product.id}
                  className="bg-card rounded-lg overflow-hidden border border-border hover:shadow-md transition-smooth group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                  data-ocid={`product-card-${product.id}`}
                >
                  {/* Product image */}
                  <div className="aspect-[4/3] bg-secondary overflow-hidden">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-4xl opacity-30">🛒</span>
                      </div>
                    )}
                  </div>
                  {/* Product info */}
                  <div className="p-4">
                    <Badge
                      variant="secondary"
                      className="text-xs mb-2 font-body"
                    >
                      {product.category}
                    </Badge>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1 leading-tight">
                      {product.name}
                    </h3>
                    {product.description && (
                      <p className="font-body text-xs text-muted-foreground mb-3 line-clamp-2">
                        {product.description}
                      </p>
                    )}
                    <p className="font-display text-xl font-bold text-primary">
                      ₹{product.priceRupees}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="py-16 px-4 bg-muted/40"
        data-ocid="about-section"
      >
        <div className="container mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4">
              About VV Mart
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              VV Mart has been serving the Sembakkam community with quality
              groceries, spices, and household essentials at honest prices. We
              believe in keeping it simple — good products, good neighbours,
              every single day.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              Whether you need fresh spices for today's cooking or everyday home
              supplies, we've got you covered. Stop by and say hello!
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
