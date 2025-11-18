import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">Éclat Bijoux</div>
      <nav>
        <ul>
          <li><a href="#">Accueil</a></li>
          <li><a href="#">Nos Bijoux</a></li>
          <li><a href="#">À propos</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
