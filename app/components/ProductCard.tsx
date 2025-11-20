import { Product } from "@/lib/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const gradient = `linear-gradient(135deg, ${product.colors[0]}, ${product.colors[1]} 50%, ${product.colors[2]})`;

  return (
    <article className="product-card" aria-labelledby={`product-${product.id}`}>
      <div className="product-image" style={{ backgroundImage: gradient }}>
        <span className="product-overlay" />
        {product.badges?.length ? (
          <div className="product-badges">
            {product.badges.map((badge) => (
              <span key={badge}>{badge}</span>
            ))}
          </div>
        ) : null}
      </div>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <h3 id={`product-${product.id}`}>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-meta">
          <div className="product-rating" aria-label={`Rated ${product.rating} out of 5`}>
            <svg width="16" height="16" viewBox="0 0 24 24" role="img" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 2.5 9.09 9.26 2 9.98l5.12 4.74L5.82 22 12 18.41 18.18 22l-1.3-7.28L22 9.98l-7.09-.72L12 2.5Z"
              />
            </svg>
            <span>{product.rating.toFixed(2)}</span>
          </div>
          <span className="product-price">${product.price}</span>
        </div>
        <div className="product-actions">
          <button type="button" className="cta">
            Add to Cart
          </button>
          <button type="button" className="ghost">
            Quick View
          </button>
        </div>
      </div>
    </article>
  );
}
