import React from 'react';
import { useStarWars } from '../context/StarWarsContext';

const ItemCard = ({ item }) => {
  const { addToFavorites, removeFromFavorites, isFavorite } = useStarWars();
  const favorite = isFavorite(item);

  const handleImageError = (e) => {
    e.target.src = 'https://via.placeholder.com/400x600/1a1a1a/ffffff?text=No+Image';
  };

  return (
    <div className="col-12 col-md-6 col-lg-4 mb-4">
      <div className="card bg-dark text-light h-100">
        <img 
          src={item.imageUrl} 
          className="card-img-top" 
          alt={item.properties.name}
          style={{ height: '300px', objectFit: 'cover' }}
          onError={handleImageError}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{item.properties.name}</h5>
          <p className="card-text flex-grow-1">
            {item.type === 'people' && (
              <>
                <small className="text-muted">Gender: {item.properties.gender}</small><br />
                <small className="text-muted">Hair Color: {item.properties.hair_color}</small><br />
                <small className="text-muted">Eye Color: {item.properties.eye_color}</small>
              </>
            )}
            {item.type === 'vehicles' && (
              <>
                <small className="text-muted">Model: {item.properties.model}</small><br />
                <small className="text-muted">Vehicle Class: {item.properties.vehicle_class}</small>
              </>
            )}
            {item.type === 'planets' && (
              <>
                <small className="text-muted">Climate: {item.properties.climate}</small><br />
                <small className="text-muted">Population: {item.properties.population}</small>
              </>
            )}
          </p>
          <div className="d-flex justify-content-between">
            <a 
              href={`#/${item.type}/${item.id}`}
              className="btn btn-outline-primary"
            >
              Learn More!
            </a>
            <button 
              className={`btn ${favorite ? 'btn-warning' : 'btn-outline-warning'}`}
              onClick={() => favorite ? removeFromFavorites(item) : addToFavorites(item)}
            >
              ♥
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;