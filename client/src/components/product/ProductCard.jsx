import { Link } from "react-router-dom";
import "./productCard.css";
import { resolveImageUrl, optimizeCloudinaryUrl } from "../../services/api";

function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} state={{ product }} className="product-link">
      <div className="product-card">
        <div className="product-image-wrapper">
          {product.imageUrl ? (
            <img
              src={optimizeCloudinaryUrl(resolveImageUrl(product.imageUrl), 400)}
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
          <h3>{product.name}</h3>
          <p className="product-price">
            {product.salePrice !== null && product.salePrice < product.basePrice ? (
              <>
                <span className="product-base-price">Rs {product.basePrice.toLocaleString()}</span>
                <span className="product-sale-price"> Rs {product.price.toLocaleString()}</span>
              </>
            ) : (
              <>Rs {product.price.toLocaleString()}</>
            )}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
