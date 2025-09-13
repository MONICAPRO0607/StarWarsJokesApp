import React, { useState, useEffect } from 'react';
import starWarsFacts from '../data/StarWarsFacts';
import './StarWarsInfo.css';

const StarWarsInfo = () => {
  const [fact, setFact] = useState(null);
  const [vehicle, setVehicle] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const randomIndex = Math.floor(Math.random() * starWarsFacts.length);
      setFact(starWarsFacts[randomIndex]);

      try {
        const res = await fetch("https://starwars-databank-server.vercel.app/api/v1/vehicles");
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const json = await res.json();

        if (json && json.data && json.data.length > 0) {
          const randomVehicle = json.data[Math.floor(Math.random() * json.data.length)];
          setVehicle(randomVehicle);
        }
      } catch (error) {
        console.error("Error al obtener vehículo:", error);
      }

      setIsLoading(false);
    };

    fetchData();
  }, []);

  if (isLoading) {
    return <p>Cargando dato aleatorio de la Galaxia...</p>;
  }

  return (
    <div className="star-wars-container">
      {fact && (
        <div className="star-wars-info-card">
          <h3>Dato aleatorio de la Galaxia</h3>
          <p className="fact">"{fact}"</p>
        </div>
      )}

      {vehicle && (
        <div className="star-wars-vehicle-card">
          <h3>🚀 Vehículo que puedes encontrar en la Galaxia</h3>
          <p className="vehicle-name">{vehicle.name}</p>
          {vehicle.image && (
            <img src={vehicle.image} alt={vehicle.name} className="vehicle-image" />
          )}
        </div>
      )}
    </div>
  );
};

export default StarWarsInfo;