import React from "react";
import { ProductCard } from "./ProductCard";

export const ProductGrid = ({ products }) => {
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-2">
      {products?.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
