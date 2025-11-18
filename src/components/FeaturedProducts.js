import React from "react";
import "./FeaturedProducts.css";

const products = [
  { id: 1, name: "Collier en or", price: "€120", image: "https://www.pinterest.com/pin/13792342604096872/" },
  { id: 2, name: "Bracelet argent", price: "€80", image: "bijou2.jpg" },
  { id: 3, name: "Boucles d'oreilles", price: "€60", image: "bijou3.jpg" },
];

function FeaturedProducts() {
  return (
    <section className="featured-products">
      <h2>Nos Bijoux Populaires</h2>
      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;
