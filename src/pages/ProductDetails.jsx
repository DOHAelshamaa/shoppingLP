import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star, Minus, Plus, ShoppingCart } from "lucide-react";
import products from "../data/products";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === id);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      document.title = `${product.name} | Shopping`;
    } else {
      document.title = "Product not found | Shopping";
    }
  }, [product]);

  if (!product) {
    return (
      <main className="container product-details-page">
        <p>This product could not be found.</p>
        <Link to="/">Back to home</Link>
      </main>
    );
  }

  const {
    name,
    price,
    originalPrice,
    rating,
    sold,
    image,
    category,
    description,
  } = product;

  const hasDiscount = originalPrice > price;

  function increaseQuantity() {
    setQuantity(quantity + 1);
  }

  function decreaseQuantity() {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  }

  return (
    <main className="container product-details-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} />
        Back to products
      </Link>

      <div className="product-details">
        <div className="product-details-image-wrapper">
          <img src={image} alt={name} />
        </div>

        <div className="product-details-info">
          <span className="product-details-category">{category}</span>
          <h1>{name}</h1>
          <p className="product-details-meta">
            <Star size={14} className="rating-star" />
            {rating} · {sold.toLocaleString()} sold
          </p>

          <div className="product-details-price-row">
            <span className="product-details-price">
              ${price.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="product-details-original-price">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <p className="product-details-description">{description}</p>

          <div className="quantity-selector">
            <button onClick={decreaseQuantity}>
              <Minus size={16} />
            </button>
            <span>{quantity}</span>
            <button onClick={increaseQuantity}>
              <Plus size={16} />
            </button>
          </div>

          <button className="add-to-cart-button">
            <ShoppingCart size={18} />
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
