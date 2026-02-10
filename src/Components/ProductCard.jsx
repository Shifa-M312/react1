import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart }) => (
  <div className="card">
    <img src={product.image} alt={`Image of ${product.name}`} />
    <h3>{product.name}</h3>
    <p>
      Price:{" "}
      {new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
      }).format(product.price)}
    </p>
    <p>Category: {product.category}</p>
    <p>Rating: ⭐ {product.rating}</p>
    <button onClick={() => onAddToCart(product)}>Add to Cart</button>
  </div>
);

export default ProductCard;