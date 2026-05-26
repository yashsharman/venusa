import Icon from "./Icon";

function ProductCard({ product }) {
  return (
    <article className="space-y-3 interactive-card fade-up">
      <div className="relative overflow-hidden bg-surface-warm">
        <span className="absolute right-3 top-3 z-10 rounded-full bg-primary px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-white">
          {product.badge}
        </span>
        <img
          alt={product.name}
          className="aspect-[0.92/1.04] w-full object-cover image-zoom"
          src={product.image}
          style={{
            objectPosition: product.imagePosition,
            transform: product.imageScale
              ? `scale(${product.imageScale})`
              : undefined,
          }}
        />
      </div>
      <div className="space-y-1">
        <h3 className="text-lg font-medium text-primary">{product.name}</h3>
        <p className="flex flex-wrap items-center gap-2 text-base text-primary">
          <span>{product.price}</span>
          <del className="text-primary/45">{product.oldPrice}</del>
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="grid h-12 grid-cols-3 items-center border border-primary/15 bg-white/50">
          <button
            className="inline-flex h-12 w-12 items-center justify-center text-primary transition hover:bg-primary/5 interactive-lift"
            type="button"
          >
            <Icon className="h-4 w-4" name="minus" />
          </button>
          <span className="inline-flex min-w-10 items-center justify-center text-sm font-medium text-primary">
            1
          </span>
          <button
            className="inline-flex h-12 w-12 items-center justify-center text-primary transition hover:bg-primary/5 interactive-lift"
            type="button"
          >
            <Icon className="h-4 w-4" name="plus" />
          </button>
        </div>
        <button
          className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-white transition hover:bg-plum interactive-lift"
          type="button"
        >
          Buy it now
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
