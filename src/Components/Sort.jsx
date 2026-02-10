import React from "react";
import "./Sort.css";

const Sort = ({ sort, setSort }) => {
  const options = [
    { value: "", label: "Sort By" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Rating" },
  ];

  return (
    <label htmlFor="sort-select">
      Sort Products:
      <select
        id="sort-select"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="sort-select"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
};

export default Sort;