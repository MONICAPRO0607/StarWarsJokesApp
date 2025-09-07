import React, { useState, useEffect } from 'react';
import JokeCard from '../components/JokeCard';
import jokesData from '../data/jokes';
import './JokeList.css'; 

const JokeList = () => {
  const [jokes, setJokes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setJokes(jokesData);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []); 

  if (isLoading) {
    return (
      <div className="page-container loading">
        <p>Cargando chistes de la Fuerza...</p>
        <div className="spinner"></div> 
      </div>
    );
  }

  return (
    <div className="page-container joke-list-background"> 
      <h2>Chistes de la Galaxia</h2>
      <div className="jokes-grid">
        {jokes.length > 0 ? (
          jokes.map((joke) => (
            <JokeCard key={joke.id} joke={joke} />
          ))
        ) : (
          <p className="no-jokes-message">¡La Fuerza no está con nosotros! No se encontraron chistes.</p>
        )}
      </div>
    </div>
  );
};

export default JokeList;