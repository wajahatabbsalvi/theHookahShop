import { Link } from "react-router-dom";
import "./productCard.css";
import { resolveImageUrl, optimizeCloudinaryUrl } from "../../services/api";

function formatPkr(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num)) return "0.00";
  return num.toLocaleString("en-PK", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function ProductCard({ product }) {
  const hasDiscount =
    product.salePrice !== null &&
    product.salePrice !== undefined &&
    Number(product.basePrice) > Number(product.price);

  return (
    <Link to={`/product/${product.id}`} state={{ product }} className="product-link">
      <div className="product-card">
        <div className="product-image-wrapper">
          {product.imageUrl ? (
            <img
              src={optimizeCloudinaryUrl(resolveImageUrl(product.imageUrl), 480)}
              alt={product.name}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="image-placeholder">{product.name}</div>
          )}

          {/* Product Hover / Tap Hookah Smoke Effect */}
          <div className="card-smoke" aria-hidden="true">
            <span className="cs-puff cs-1" />
            <span className="cs-puff cs-2" />
            <span className="cs-puff cs-3" />
          </div>
        </div>

        <div className="product-info">
          <h3 className="product-title">{String(product.name || "").toUpperCase()}</h3>

          <div className="product-price">
            {hasDiscount ? (
              <>
                <span className="product-base-price">Rs.{formatPkr(product.basePrice)}</span>
                <span className="product-sale-price">Rs.{formatPkr(product.price)} PKR</span>
              </>
            ) : (
              <span className="product-sale-price">Rs.{formatPkr(product.price)} PKR</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
