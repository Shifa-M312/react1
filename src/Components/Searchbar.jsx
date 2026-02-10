import React from 'react';
import './Searchbar.css';

const Searchbar = ({ search, setSearch }) => (
  <label>
    Search Products:
    <input
      type="text"
      value={search}
      placeholder="Search products..."
      onChange={(e) => setSearch(e.target.value)}
      className="search-input"
    />
  </label>
);

export default Searchbar;