import React, { useEffect, useState } from "react";
import { fetchProductsForCategory } from "../modules/network";
import { ProductGrid } from "../components/ProductGrid";
import { useParams } from "react-router";

export const Category = () => {
  const { slug: category } = useParams();
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetchProductsForCategory(category).then((data) => setProducts(data));
  }, [category]);
  return <ProductGrid products={products} />;
};
