import React from 'react';
import './About.css'; 
import StarWarsInfo from '../components/StarWarsInfo';

const About = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <h2>Sobre este proyecto</h2>
        <p className="intro-text">
          Este proyecto fue creado con la sabiduría de los Jedi para demostrar las maravillas de React:
        </p>
        <ul className="feature-list">
          <li className="feature-item">
            <span>🚀</span> Componentes y JSX
          </li>
          <li className="feature-item">
            <span>✨</span> Estado (useState)
          </li>
          <li className="feature-item">
            <span>🌌</span> Efectos (useEffect)
          </li>
          <li className="feature-item">
            <span>🔗</span> Props
          </li>
          <li className="feature-item">
            <span>🗺️</span> React Router
          </li>
        </ul>
        <p className="otro-text">
          ¡Que la Fuerza te acompañe en tu aprendizaje de React!
        </p>
        <StarWarsInfo />
      </div>
    </div>
  );
};

export default About;