import React, { use } from "react";
import { NavLink } from "react-router";

const categoryPromise = fetch("/categories.json").then((res) => res.json());

const Categories = () => {
  // console.log(categoryPromise);
  const categories = use(categoryPromise);

  return (
    <div>
      <h1 className="font-bold">All Categories ({categories.length})</h1>
      <div className="grid grid-cols-1 mt-5 gap-1">
        {categories.map((categories) => (
          <NavLink
            className={"btn bg-base-100 border-0 hover:bg-base-200 font-semibold"}
            key={categories.id}
            to={`/category/${categories.id}`}
          >
            {categories.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Categories;
