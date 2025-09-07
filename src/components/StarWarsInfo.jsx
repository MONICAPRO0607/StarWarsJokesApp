
import React, { useState, useEffect } from 'react';
import starWarsFacts from '../data/StarWarsFacts';
import './StarWarsInfo.css';

const StarWarsInfo = () => {
  const [fact, setFact] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * starWarsFacts.length);
      setFact(starWarsFacts[randomIndex]);
      setIsLoading(false);
    }, 1000); 

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <p>Cargando dato aleatorio de la Galaxia...</p>;
  }

  if (fact) {
    return (
      <div className="star-wars-info-card">
        <h3>Dato aleatorio de la Galaxia</h3>
        <p>"{fact}"</p>
      </div>
    );
  }

  return null;
};

export default StarWarsInfo;
