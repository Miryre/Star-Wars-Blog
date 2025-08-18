import React, { useState, useEffect } from 'react';
import { useStarWars } from '../context/StarWarsContext';
import { useRouter } from './routes';

const PlanetDetail = () => {
  const { currentPath } = useRouter();
  const { planets, favorites, addToFavorites, removeFromFavorites, isFavorite } = useStarWars();
  const [planet, setPlanet] = useState(null);
  const [loading, setLoading] = useState(true);

  // extract planet id from url (#/planets/1)
  const planetId = currentPath.split('/')[2];

  useEffect(() => {
    const fetchPlanetDetails = async () => {
      setLoading(true);
      try {
        // find planet in our existing data first
        const existingPlanet = planets.find(p => p.id === planetId);
        
        if (existingPlanet) {
          setPlanet(existingPlanet);
        } else {
          // fetch from api if not found
          const response = await fetch(`https://www.swapi.tech/api/planets/${planetId}`);
          const data = await response.json();
          
          const planetData = {
            ...data.result,
            type: 'planets',
            id: planetId,
            imageUrl: `https://starwars-visualguide.com/assets/img/planets/${planetId}.jpg`
          };
          
          setPlanet(planetData);
        }
      } catch (error) {
        console.error('Error fetching planet:', error);
      } finally {
        setLoading(false);
      }
    };

    if (planetId) {
      fetchPlanetDetails();
    }
  }, [planetId, planets]);

  const handleFavoriteClick = () => {
    if (isFavorite(planet)) {
      removeFromFavorites(planet);
    } else {
      addToFavorites(planet);
    }
  };

  if (loading) {
    return (
      <div className="bg-dark min-vh-100 d-flex justify-content-center align-items-center">
        <div className="text-center text-light">
          <div className="spinner-border text-warning mb-3">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p>Loading planet details...</p>
        </div>
      </div>
    );
  }

  if (!planet) {
    return (
      <div className="bg-dark min-vh-100 d-flex justify-content-center align-items-center">
        <div className="text-center text-light">
          <h2>Planet not found</h2>
          <a href="#/" className="btn btn-warning">Back to Home</a>
        </div>
      </div>
    );
  }

  const isPlanetFavorite = isFavorite(planet);
  const imageSeed = planet.id || planetId;

  return (
    <div className="bg-dark min-vh-100">
      <link 
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" 
        rel="stylesheet" 
      />
      
      {/* navigation */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <a href="#/" className="navbar-brand">
            <strong>Star Wars Blog</strong>
          </a>
          <div className="navbar-nav ms-auto">
            <a href="#/favorites" className="btn btn-outline-warning position-relative me-2">
              Favorites
              {favorites.length > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {favorites.length}
                </span>
              )}
            </a>
          </div>
        </div>
      </nav>

      {/* planet details */}
      <div className="container mt-4">
        <button 
          onClick={() => window.history.back()} 
          className="btn btn-secondary mb-4"
        >
          ← Back
        </button>
        
        <div className="row">
          <div className="col-md-4">
            {/* lorem picsum image for planet */}
            <img 
              src={`https://picsum.photos/seed/${imageSeed}/600/800`}
              className="img-fluid rounded shadow"
              alt={planet.properties.name}
              style={{ width: '100%', height: '500px', objectFit: 'cover' }}
              onError={(e) => {
                e.target.src = `https://picsum.photos/600/800?random=${imageSeed}`;
              }}
            />
          </div>
          
          <div className="col-md-8">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h1 className="text-warning">{planet.properties.name}</h1>
              <button 
                className={`btn ${isPlanetFavorite ? 'btn-warning' : 'btn-outline-warning'}`}
                onClick={handleFavoriteClick}
              >
                {isPlanetFavorite ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
              </button>
            </div>
            
            <div className="card bg-secondary text-light">
              <div className="card-body">
                <h5 className="card-title text-warning">Planet Details</h5>
                <div className="row">
                  <div className="col-md-6">
                    <p><strong>Climate:</strong> {planet.properties.climate}</p>
                    <p><strong>Terrain:</strong> {planet.properties.terrain}</p>
                    <p><strong>Population:</strong> {planet.properties.population}</p>
                    <p><strong>Diameter:</strong> {planet.properties.diameter} km</p>
                  </div>
                  <div className="col-md-6">
                    <p><strong>Rotation Period:</strong> {planet.properties.rotation_period} hours</p>
                    <p><strong>Orbital Period:</strong> {planet.properties.orbital_period} days</p>
                    <p><strong>Gravity:</strong> {planet.properties.gravity}</p>
                    <p><strong>Surface Water:</strong> {planet.properties.surface_water}%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanetDetail;