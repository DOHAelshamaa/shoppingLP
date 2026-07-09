import categories from "../data/categories";
import CategoryCard from "./CategoryCard";
import "./Categories.css";

function Categories() {
  return (
    <section className="categories">
      <div className="container">
        <h2 className="section-title">Shop by Category</h2>
        <div className="categories-grid">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
