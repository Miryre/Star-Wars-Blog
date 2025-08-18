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
      <div 
        className="min-vh-100 d-flex justify-content-center align-items-center"
        style={{
          background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)'
        }}
      >
        <div className="text-center text-light">
          <div 
            className="spinner-border mb-4"
            style={{ 
              width: '4rem', 
              height: '4rem',
              color: '#4a90e2',
              borderWidth: '4px'
            }}
          >
            <span className="visually-hidden">Loading...</span>
          </div>
          <h3 
            className="fw-bold"
            style={{
              color: '#4a90e2',
              letterSpacing: '2px'
            }}
          >
            🪐 Loading Planet... 🪐
          </h3>
        </div>
      </div>
    );
  }

  if (!planet) {
    return (
      <div 
        className="min-vh-100 d-flex justify-content-center align-items-center"
        style={{
          background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)'
        }}
      >
        <div className="text-center text-light">
          <h2 className="mb-4">Planet not found</h2>
          <a 
            href="#/" 
            className="btn fw-bold text-white"
            style={{
              background: 'linear-gradient(45deg, #4a90e2, #5aa3f0)',
              border: 'none',
              borderRadius: '25px',
              padding: '12px 30px'
            }}
          >
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  const isPlanetFavorite = isFavorite(planet);
  const imageSeed = planet.id || planetId;

  return (
    <div className="min-vh-100" style={{ background: '#0f0f23' }}>
      <link 
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" 
        rel="stylesheet" 
      />
      <link 
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" 
        rel="stylesheet" 
      />
      
      {/* space themed navigation */}
      <nav 
        className="navbar navbar-expand-lg navbar-dark"
        style={{
          background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(74, 144, 226, 0.3)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
        }}
      >
        <div className="container">
          <a 
            href="#/" 
            className="navbar-brand fw-bold d-flex align-items-center"
            style={{
              fontSize: '1.5rem',
              background: 'linear-gradient(45deg, #4a90e2, #5aa3f0)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              textDecoration: 'none'
            }}
          >
            <span className="me-2" style={{ color: '#4a90e2' }}>🌌</span>
            Star Wars Universe
          </a>
          
          <div className="navbar-nav ms-auto">
            <a 
              href="#/favorites" 
              className="btn fw-bold text-white me-3"
              style={{
                background: 'linear-gradient(45deg, #4a90e2, #5aa3f0)',
                border: 'none',
                borderRadius: '25px',
                padding: '10px 20px'
              }}
            >
              <i className="fas fa-heart me-2"></i>
              Favorites
              {favorites.length > 0 && (
                <span 
                  className="ms-2 badge bg-danger"
                  style={{ borderRadius: '50%', fontSize: '0.7rem' }}
                >
                  {favorites.length}
                </span>
              )}
            </a>
          </div>
        </div>
      </nav>

      {/* planet details */}
      <div 
        className="py-5"
        style={{
          background: 'linear-gradient(180deg, #1a1a2e 0%, #0f0f23 100%)'
        }}
      >
        <div className="container">
          <button 
            onClick={() => window.history.back()} 
            className="btn fw-bold text-white mb-4"
            style={{
              background: 'linear-gradient(45deg, #4a90e2, #5aa3f0)',
              border: 'none',
              borderRadius: '25px',
              padding: '12px 20px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05)';
              e.target.style.boxShadow = '0 8px 20px rgba(74, 144, 226, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.boxShadow = 'none';
            }}
          >
            <i className="fas fa-arrow-left me-2"></i>
            Back
          </button>
          
          <div className="row">
            <div className="col-md-5">
              {/* planet image */}
              <div 
                className="position-relative overflow-hidden shadow-lg"
                style={{ borderRadius: '20px' }}
              >
                <img 
                  src={`https://picsum.photos/seed/${imageSeed}/600/800`}
                  className="w-100"
                  alt={planet.properties.name}
                  style={{ 
                    height: '600px', 
                    objectFit: 'cover',
                    filter: 'brightness(0.9) contrast(1.1)'
                  }}
                  onError={(e) => {
                    e.target.src = `https://picsum.photos/600/800?random=${imageSeed}`;
                  }}
                />
                
                {/* gradient overlay */}
                <div 
                  className="position-absolute w-100 h-100"
                  style={{
                    top: 0,
                    left: 0,
                    background: 'linear-gradient(180deg, transparent 0%, rgba(15, 15, 35, 0.3) 100%)'
                  }}
                ></div>

                {/* planet type badge */}
                <div 
                  className="position-absolute badge text-white fw-bold px-4 py-2"
                  style={{
                    top: '20px',
                    right: '20px',
                    background: 'linear-gradient(45deg, #4a90e2, #5aa3f0)',
                    borderRadius: '25px',
                    fontSize: '0.9rem',
                    letterSpacing: '1px'
                  }}
                >
                  🪐 PLANET
                </div>
              </div>
            </div>
            
            <div className="col-md-7">
              <div className="ps-md-4">
                <div className="d-flex justify-content-between align-items-start mb-4">
                  <h1 
                    className="display-4 fw-bold mb-0"
                    style={{
                      color: '#4a90e2',
                      letterSpacing: '1px'
                    }}
                  >
                    {planet.properties.name}
                  </h1>
                  <button 
                    className={`btn btn-lg fw-bold ${isPlanetFavorite ? 'text-white' : 'text-white'}`}
                    style={{
                      background: isPlanetFavorite ? 
                        'linear-gradient(45deg, #dc3545, #ff4757)' : 
                        'linear-gradient(45deg, #4a90e2, #5aa3f0)',
                      border: 'none',
                      borderRadius: '25px',
                      padding: '12px 24px',
                      transition: 'all 0.3s ease'
                    }}
                    onClick={handleFavoriteClick}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'scale(1.05)';
                      e.target.style.boxShadow = '0 8px 20px rgba(74, 144, 226, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'scale(1)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    {isPlanetFavorite ? (
                      <>
                        <i className="fas fa-heart me-2"></i>
                        Remove from Favorites
                      </>
                    ) : (
                      <>
                        <i className="far fa-heart me-2"></i>
                        Add to Favorites
                      </>
                    )}
                  </button>
                </div>
                
                <div 
                  className="p-4 shadow-lg"
                  style={{
                    background: 'linear-gradient(145deg, #1a1a2e 0%, #16213e 100%)',
                    borderRadius: '20px',
                    border: '1px solid rgba(74, 144, 226, 0.2)'
                  }}
                >
                  <h3 
                    className="mb-4 fw-bold"
                    style={{ color: '#4a90e2' }}
                  >
                    <i className="fas fa-globe me-3"></i>
                    Planet Details
                  </h3>
                  
                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <strong className="text-white">
                          <i className="fas fa-cloud me-2" style={{ color: '#4a90e2' }}></i>
                          Climate:
                        </strong>
                        <div className="text-white mt-1">{planet.properties.climate}</div>
                      </div>
                      <div className="mb-3">
                        <strong className="text-white">
                          <i className="fas fa-mountain me-2" style={{ color: '#4a90e2' }}></i>
                          Terrain:
                        </strong>
                        <div className="text-white mt-1">{planet.properties.terrain}</div>
                      </div>
                      <div className="mb-3">
                        <strong className="text-white">
                          <i className="fas fa-users me-2" style={{ color: '#4a90e2' }}></i>
                          Population:
                        </strong>
                        <div className="text-white mt-1">{planet.properties.population}</div>
                      </div>
                      <div className="mb-3">
                        <strong className="text-white">
                          <i className="fas fa-ruler-combined me-2" style={{ color: '#4a90e2' }}></i>
                          Diameter:
                        </strong>
                        <div className="text-white mt-1">{planet.properties.diameter} km</div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <strong className="text-white">
                          <i className="fas fa-redo-alt me-2" style={{ color: '#4a90e2' }}></i>
                          Rotation Period:
                        </strong>
                        <div className="text-white mt-1">{planet.properties.rotation_period} hours</div>
                      </div>
                      <div className="mb-3">
                        <strong className="text-white">
                          <i className="fas fa-orbit me-2" style={{ color: '#4a90e2' }}></i>
                          Orbital Period:
                        </strong>
                        <div className="text-white mt-1">{planet.properties.orbital_period} days</div>
                      </div>
                      <div className="mb-3">
                        <strong className="text-white">
                          <i className="fas fa-weight-hanging me-2" style={{ color: '#4a90e2' }}></i>
                          Gravity:
                        </strong>
                        <div className="text-white mt-1">{planet.properties.gravity}</div>
                      </div>
                      <div className="mb-3">
                        <strong className="text-white">
                          <i className="fas fa-water me-2" style={{ color: '#4a90e2' }}></i>
                          Surface Water:
                        </strong>
                        <div className="text-white mt-1">{planet.properties.surface_water}%</div>
                      </div>
                    </div>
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