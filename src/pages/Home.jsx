import { fetchCategories, fetchProducts } from "../modules/network";
import { CategoryLink } from "../components/CategoryLink";
import { useEffect, useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { ProductGrid } from "../components/ProductGrid";

export const Home = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetchCategories().then((data) => setCategories(data));
    fetchProducts().then((data) => setProducts(data));
  }, []);
  return (
    <div>
      <ul className="flex gap-2">
        {categories?.map((category, index) => (
          <CategoryLink key={index} category={category} />
        ))}
      </ul>
      <ProductGrid products={products} />
    </div>
  );
};
