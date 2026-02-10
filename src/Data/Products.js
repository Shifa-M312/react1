// src/Data/Products.js

import headphoneImg from "../assets/headphone.jpg";
import shoesImg from "../assets/Shoes.jpg";
import coffeeMugImg from "../assets/coffee_mug.jpg";
import iphoneImg from "../assets/iphone.jpg";

export const products = [
  {
    id: 1,
    name: "Headphone",
    price: 2000,
    category: "Electronics",
    rating: 4.5,
    image: headphoneImg,
  },
  {
    id: 2,
    name: "Shoes",
    price: 1500,
    category: "Fashion",
    rating: 4.2,
    image: shoesImg,
  },
  {
    id: 3,
    name: "Coffee Mug",
    price: 300,
    category: "Kitchen",
    rating: 3.8,
    image: coffeeMugImg,
  },
  {
    id: 4,
    name: "iPhone",
    price: 100000,
    category: "Gadget",
    rating: 4.7,
    image: iphoneImg,
  },
];