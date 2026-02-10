import React from 'react';
import { products } from '../Data/Products';
import './Filter.css';

const Filter = ({ category, setCategory }) => {
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <label>
      Filter by Category:
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="filter-select"
      >
        <option value="">All Categories</option>
        {categories.map((cat, i) => (
          <option key={i} value={cat}>{cat}</option>
        ))}
      </select>
    </label>
  );
};

export default Filter;