import {
  Shirt,
  Watch,
  Headphones,
  Home,
  Sparkles,
  Gamepad2,
  Dumbbell,
  PawPrint,
} from "lucide-react";

const iconMap = {
  Shirt,
  Watch,
  Headphones,
  Home,
  Sparkles,
  Gamepad2,
  Dumbbell,
  PawPrint,
};

function CategoryCard({ category }) {
  const { name, icon } = category;
  const Icon = iconMap[icon];

  return (
    <div className="category-card">
      <Icon className="category-icon" size={26} />
      <p className="category-name">{name}</p>
    </div>
  );
}

export default CategoryCard;
