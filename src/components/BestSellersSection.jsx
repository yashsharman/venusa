import { Link } from "react-router-dom";
import { products } from "../data/siteData";
import ProductCard from "./ProductCard";

function BestSellersSection() {
  return (
    <section className="section-shell bg-surface-warm px-4 py-10 sm:px-6 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between fade-up">
          <div>
            <h2 className="text-3xl font-medium text-primary">Best Sellers</h2>
            <p className="mt-2 text-base text-primary/70">
              A curated edit of the most-loved Venusa treats.
            </p>
          </div>
          <Link
            className="text-sm font-semibold uppercase tracking-[0.18em] text-primary transition hover:text-plum interactive-lift"
            to="/shop"
          >
            View all products
          </Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BestSellersSection;
