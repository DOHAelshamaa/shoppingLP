import products from "../data/products";
import ProductCard from "./ProductCard";
import "./ProductsGrid.css";

function ProductsGrid() {
  return (
    <section className="products-section">
      <div className="container">
        <h2 className="section-title">Popular Products</h2>
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductsGrid;
