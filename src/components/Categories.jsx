import React, { use } from "react";
import { NavLink } from "react-router";

const categoryPromise = fetch("/categories.json").then((res) => res.json());

const Categories = () => {
  const categories = use(categoryPromise);

//   console.log(categories);
  return (
    <div>
      <h2 className="font-bold">All Categories ({categories.length})</h2>

      <div className="grid grid-cols-1 mt-5 gap-3">
        {categories.map((category) => (
          <NavLink to={`/category/${category.id}`} key={category.id} className={"btn hover:bg-base-200 bg-white border-none font-semibold text-accent"}>{category.name}</NavLink>
        ))}
      </div>
    </div>
  );
};

export default Categories;
