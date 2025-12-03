import React from "react";

export const ProductCard = ({ product }) => {
  const { title, description, image } = product;
  return (
    <div className="card bg-base-100 w-96 shadow-sm mt-10">
      <figure>
        <img src={image} alt={title} />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>{description}</p>
        <div className="card-actions justify-end">
          <button className="btn btn-primary">Buy Now</button>
        </div>
      </div>
    </div>
  );
};
