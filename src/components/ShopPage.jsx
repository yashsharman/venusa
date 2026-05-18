import { products } from "../data/siteData";
import ProductCard from "./ProductCard";

function ShopPage() {
  return (
    <section className="bg-surface px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-plum">
            Venusa Shop
          </p>
          <h1 className="font-display text-5xl font-semibold italic text-primary sm:text-6xl">
            All Chocolate Collections
          </h1>
          <p className="text-lg leading-8 text-primary/78">
            Explore the full Venusa line, from signature milk bars to gifting-ready
            boxes designed for celebrations, cravings, and thoughtful surprises.
          </p>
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

export default ShopPage;
