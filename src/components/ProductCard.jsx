import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Star, ShoppingCart, Check } from "lucide-react";

function ProductCard({ product }) {
  const { id, name, price, originalPrice, rating, sold, image } = product;
  const hasDiscount = originalPrice > price;
  const discountPercent = hasDiscount
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;

    const timer = setTimeout(() => {
      setAdded(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [added]);

  function handleQuickAdd(event) {
    event.preventDefault();
    event.stopPropagation();
    setAdded(true);
  }

  return (
    <Link to={`/product/${id}`} className="product-card">
      <div className="product-image-wrapper">
        <img src={image} alt={name} className="product-image" />
        {hasDiscount && (
          <span className="product-badge">-{discountPercent}%</span>
        )}
        <button className="quick-add-button" onClick={handleQuickAdd}>
          {added ? (
            <>
              <Check size={14} />
              Added
            </>
          ) : (
            <>
              <ShoppingCart size={14} />
              Quick Add
            </>
          )}
        </button>
      </div>
      <div className="product-info">
        <p className="product-name">{name}</p>
        <div className="product-price-row">
          <span className="product-price">${price.toFixed(2)}</span>
          {hasDiscount && (
            <span className="product-original-price">
              ${originalPrice.toFixed(2)}
            </span>
          )}
        </div>
        <p className="product-meta">
          <Star size={13} className="rating-star" />
          {rating} · {sold.toLocaleString()} sold
        </p>
      </div>
    </Link>
  );
}

export default ProductCard;
