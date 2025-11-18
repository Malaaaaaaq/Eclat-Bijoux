import React from "react";
import Header from "./Header";
import Hero from "./Hero";
import FeaturedProducts from "./FeaturedProducts";
import Footer from "./Footer";
import ProductList from "./ProductList";
import ContactForm from "./ContactForm";


function App() {
  return (
    <div>
      <Header />
      <Hero />
      <FeaturedProducts />
      <Footer />
      <ProductList/>
        <ContactForm/>
    </div>
  );
}

export default App;
