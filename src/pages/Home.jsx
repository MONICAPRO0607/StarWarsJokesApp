import React from 'react';
import './Home.css';

const Home = () => {
  return (
   <div className="home-container">
      <div className="galaxy-background"></div> 
      <div className="starship-background"></div> 
      <div className="home-content">
        <h1>Bienvenido a la Galaxia de los Chistes</h1>
        <p>Aquí encontrarás los chistes más graciosos de Star Wars.</p>
      </div>
    </div>
  );
};

export default Home;