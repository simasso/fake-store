import React from "react";
import { Link } from "react-router";

export const CategoryLink = ({ category }) => {
  const slug = category.replaceAll("'", "").replaceAll(" ", "-");
  return (
    <li className="border rounded-md px-3 pb-2 pt-1">
      <Link to={`/category/${slug}`}>{category}</Link>
    </li>
  );
};
