import React, { useState } from "react";
import { products } from "./Data/Products";
import Navbar from "./Components/Navbar";
import ProductList from "./Components/ProductList";
import Searchbar from "./Components/Searchbar";
import Filter from "./Components/Filter";
import Sort from "./Components/Sort";
import "./App.css";

const App = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

 
  let filteredProducts = products
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => (category ? p.category === category : true));

 
  switch (sort) {
    case "price-low":
      filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
      break;
    case "rating":
      filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
      break;
    default:
      break;
  }

  return (
    <div className="app-container">
      <Navbar />
      <h1 className="page-title">Product Listing</h1>

     
      <div className="controls">
        <Searchbar search={search} setSearch={setSearch} />
        <Filter category={category} setCategory={setCategory} />
        <Sort sort={sort} setSort={setSort} />
      </div>

      
      {filteredProducts.length === 0 ? (
        <p className="empty-message">No products found.</p>
      ) : (
        <ProductList products={filteredProducts} />
      )}
    </div>
  );
};

export default App;