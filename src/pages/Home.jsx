import { fetchCategories, fetchProducts } from "../modules/network";
import { CategoryLink } from "../components/CategoryLink";
import { useEffect, useState } from "react";
import { ProductCard } from "../components/ProductCard";

export const Home = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetchCategories().then((data) => setCategories(data));
    fetchProducts().then((data) => setProducts(data));
  }, []);
  console.log(categories);
  return (
    <div>
      <ul className="flex gap-2">
        {categories?.map((category, index) => (
          <CategoryLink key={index} category={category} />
        ))}
      </ul>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-2">
        {products?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
