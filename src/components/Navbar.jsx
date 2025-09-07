import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; 

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">Star Wars Jokes</Link>
      <ul className="navbar-links">
        <li>
          <Link to="/jokes">Ver Chistes</Link>
        </li>
        <li>
          <Link to="/about">Sobre este proyecto</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;