import React from 'react';
import ProductCard from './ProductCard';
import './ProductList.css';

const ProductList = ({ products }) => (
  <section aria-label="Product List" className="grid">
    {products.map((p) => (
      <ProductCard
        key={p.id}
        product={p}
        onAddToCart={(prod) => console.log(`Added ${prod.name} to cart`)}
      />
    ))}
  </section>
);

export default ProductList;