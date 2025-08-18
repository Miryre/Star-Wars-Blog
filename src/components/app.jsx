import React from 'react';
import { Route } from './routes';
import { useStarWars } from '../context/StarWarsContext';
import CharacterDetail from './CharacterDetail';
import VehicleDetail from './VehicleDetail';
import PlanetDetail from './PlanetDetail';
import FavoritesPage from './FavoritesPage';
import SearchBar from './SearchBar';

const HomePage = () => {
  const { people, vehicles, planets, favorites, addToFavorites, removeFromFavorites, isFavorite } = useStarWars();

  // handle favorite clicks for any type of item
  const handleFavoriteClick = (item) => {
    if (isFavorite(item)) {
      removeFromFavorites(item);
    } else {
      addToFavorites(item);
    }
  };

  // handle learn more clicks - route to correct detail page based on type
  const handleLearnMore = (item) => {
    window.location.hash = `#/${item.type}/${item.id}`;
  };

  // sleek modern card design with space blue theme
  const renderItemCard = (item, index) => {
    const isItemFavorite = isFavorite(item);
    const imageSeed = item.id || index + 100;

    return (
      <div key={`${item.type}-${index}`} className="col-12 col-md-6 col-lg-4 mb-4">
        <div 
          className="card h-100 shadow-lg border-0 position-relative overflow-hidden"
          style={{
            background: 'linear-gradient(145deg, #1a1a2e 0%, #16213e 100%)',
            borderRadius: '20px',
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-8px)';
            e.currentTarget.style.boxShadow = '0 20px 40px rgba(74, 144, 226, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
          }}
        >
          {/* image container with overlay */}
          <div className="position-relative overflow-hidden" style={{ height: '280px', borderRadius: '20px 20px 0 0' }}>
            <img 
              src={`https://picsum.photos/seed/${imageSeed}/400/300`}
              className="w-100 h-100"
              alt={item.properties.name}
              style={{ 
                objectFit: 'cover',
                filter: 'brightness(0.8) contrast(1.1)',
                transition: 'all 0.3s ease'
              }}
              onError={(e) => {
                e.target.src = `https://picsum.photos/400/300?random=${imageSeed}`;
              }}
            />
            
            {/* gradient overlay */}
            <div 
              className="position-absolute w-100 h-100"
              style={{
                top: 0,
                left: 0,
                background: 'linear-gradient(180deg, transparent 0%, rgba(26, 26, 46, 0.8) 100%)'
              }}
            ></div>
            
            {/* type badge */}
            <div 
              className="position-absolute badge text-white fw-bold px-3 py-2"
              style={{
                top: '15px',
                right: '15px',
                background: 'linear-gradient(45deg, #4a90e2, #5aa3f0)',
                borderRadius: '25px',
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}
            >
              {item.type === 'people' ? '👤 Character' : item.type === 'vehicles' ? '🚀 Vehicle' : '🪐 Planet'}
            </div>
            
            {/* favorite button */}
            <button
              className={`position-absolute btn btn-sm border-0 ${isItemFavorite ? 'text-danger' : 'text-white'}`}
              style={{
                top: '15px',
                left: '15px',
                background: 'rgba(0, 0, 0, 0.6)',
                backdropFilter: 'blur(10px)',
                borderRadius: '50%',
                width: '45px',
                height: '45px',
                fontSize: '1.2rem',
                transition: 'all 0.3s ease'
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleFavoriteClick(item);
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(74, 144, 226, 0.8)';
                e.target.style.transform = 'scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(0, 0, 0, 0.6)';
                e.target.style.transform = 'scale(1)';
              }}
            >
              {isItemFavorite ? '❤️' : '🤍'}
            </button>
          </div>
          
          {/* content */}
          <div className="card-body text-light p-4">
            <h5 
              className="card-title mb-3 fw-bold"
              style={{
                color: '#4a90e2',
                fontSize: '1.4rem',
                letterSpacing: '0.5px'
              }}
            >
              {item.properties.name}
            </h5>
            
            <div className="mb-4" style={{ minHeight: '80px' }}>
              {item.type === 'people' && (
                <div className="d-flex flex-column gap-1">
                  <span className="small" style={{ color: '#ffffff' }}>
                    <i className="fas fa-user me-2" style={{ color: '#4a90e2' }}></i>
                    <strong>Gender:</strong> {item.properties.gender}
                  </span>
                  <span className="small" style={{ color: '#ffffff' }}>
                    <i className="fas fa-palette me-2" style={{ color: '#4a90e2' }}></i>
                    <strong>Hair:</strong> {item.properties.hair_color}
                  </span>
                  <span className="small" style={{ color: '#ffffff' }}>
                    <i className="fas fa-eye me-2" style={{ color: '#4a90e2' }}></i>
                    <strong>Eyes:</strong> {item.properties.eye_color}
                  </span>
                </div>
              )}
              {item.type === 'vehicles' && (
                <div className="d-flex flex-column gap-1">
                  <span className="small" style={{ color: '#ffffff' }}>
                    <i className="fas fa-cog me-2" style={{ color: '#4a90e2' }}></i>
                    <strong>Model:</strong> {item.properties.model}
                  </span>
                  <span className="small" style={{ color: '#ffffff' }}>
                    <i className="fas fa-tags me-2" style={{ color: '#4a90e2' }}></i>
                    <strong>Class:</strong> {item.properties.vehicle_class}
                  </span>
                  <span className="small" style={{ color: '#ffffff' }}>
                    <i className="fas fa-industry me-2" style={{ color: '#4a90e2' }}></i>
                    <strong>Manufacturer:</strong> {item.properties.manufacturer}
                  </span>
                </div>
              )}
              {item.type === 'planets' && (
                <div className="d-flex flex-column gap-1">
                  <span className="small" style={{ color: '#ffffff' }}>
                    <i className="fas fa-cloud me-2" style={{ color: '#4a90e2' }}></i>
                    <strong>Climate:</strong> {item.properties.climate}
                  </span>
                  <span className="small" style={{ color: '#ffffff' }}>
                    <i className="fas fa-users me-2" style={{ color: '#4a90e2' }}></i>
                    <strong>Population:</strong> {item.properties.population}
                  </span>
                  <span className="small" style={{ color: '#ffffff' }}>
                    <i className="fas fa-mountain me-2" style={{ color: '#4a90e2' }}></i>
                    <strong>Terrain:</strong> {item.properties.terrain}
                  </span>
                </div>
              )}
            </div>
            
            <button 
              className="btn w-100 fw-bold text-white"
              style={{
                background: 'linear-gradient(45deg, #4a90e2, #5aa3f0)',
                border: 'none',
                borderRadius: '25px',
                padding: '12px',
                fontSize: '0.9rem',
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
                transition: 'all 0.3s ease'
              }}
              onClick={() => handleLearnMore(item)}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.02)';
                e.target.style.boxShadow = '0 8px 20px rgba(74, 144, 226, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = 'none';
              }}
            >
              Explore Details
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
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
        className="navbar navbar-expand-lg navbar-dark sticky-top"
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
          
          {/* search bar */}
          <div className="mx-auto" style={{ width: '450px' }}>
            <SearchBar />
          </div>
          
          <div className="navbar-nav">
            <a 
              href="#/favorites" 
              className="btn position-relative fw-bold text-white"
              style={{
                background: 'linear-gradient(45deg, #4a90e2, #5aa3f0)',
                border: 'none',
                borderRadius: '25px',
                padding: '10px 20px',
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
              <i className="fas fa-heart me-2"></i>
              Favorites
              {favorites.length > 0 && (
                <span 
                  className="position-absolute translate-middle badge bg-danger"
                  style={{
                    top: '0',
                    left: '100%',
                    borderRadius: '50%',
                    fontSize: '0.7rem'
                  }}
                >
                  {favorites.length}
                </span>
              )}
            </a>
          </div>
        </div>
      </nav>

      {/* space hero section */}
      <section 
        className="py-5"
        style={{
          background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* animated background */}
        <div 
          className="position-absolute w-100 h-100"
          style={{
            top: 0,
            left: 0,
            background: 'radial-gradient(circle at 20% 50%, rgba(74, 144, 226, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(90, 163, 240, 0.1) 0%, transparent 50%)',
            animation: 'pulse 4s ease-in-out infinite alternate'
          }}
        ></div>
        
        <div className="container text-center position-relative">
          <h1 
            className="display-3 fw-bold mb-4"
            style={{
              background: 'linear-gradient(45deg, #4a90e2, #5aa3f0, #4a90e2)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              letterSpacing: '2px'
            }}
          >
            🌌 Explore the Galaxy 🌌
          </h1>
          <p 
            className="lead text-light mb-0"
            style={{
              fontSize: '1.3rem',
              opacity: 0.9,
              letterSpacing: '1px'
            }}
          >
            Discover characters, vehicles, and planets from a galaxy far, far away...
          </p>
        </div>
      </section>

      {/* content sections */}
      <div 
        className="py-5"
        style={{
          background: 'linear-gradient(180deg, #1a1a2e 0%, #0f0f23 100%)'
        }}
      >
        <div className="container">
          {/* characters section */}
          <section className="mb-5">
            <div className="d-flex align-items-center mb-4">
              <h2 
                className="fw-bold mb-0 me-3"
                style={{
                  color: '#4a90e2',
                  fontSize: '2.2rem',
                  letterSpacing: '1px'
                }}
              >
                <i className="fas fa-users me-3"></i>
                Characters
              </h2>
              <span 
                className="badge fs-6 px-3 py-2 text-white"
                style={{
                  background: 'linear-gradient(45deg, #4a90e2, #5aa3f0)',
                  borderRadius: '20px'
                }}
              >
                {people.length} Heroes & Villains
              </span>
            </div>
            <div className="row">
              {people.map((person, index) => renderItemCard(person, index))}
            </div>
          </section>

          {/* vehicles section */}
          <section className="mb-5">
            <div className="d-flex align-items-center mb-4">
              <h2 
                className="fw-bold mb-0 me-3"
                style={{
                  color: '#4a90e2',
                  fontSize: '2.2rem',
                  letterSpacing: '1px'
                }}
              >
                <i className="fas fa-rocket me-3"></i>
                Vehicles
              </h2>
              <span 
                className="badge fs-6 px-3 py-2 text-white"
                style={{
                  background: 'linear-gradient(45deg, #4a90e2, #5aa3f0)',
                  borderRadius: '20px'
                }}
              >
                {vehicles.length} Starships & Speeders
              </span>
            </div>
            <div className="row">
              {vehicles.map((vehicle, index) => renderItemCard(vehicle, index))}
            </div>
          </section>

          {/* planets section */}
          <section className="mb-5">
            <div className="d-flex align-items-center mb-4">
              <h2 
                className="fw-bold mb-0 me-3"
                style={{
                  color: '#4a90e2',
                  fontSize: '2.2rem',
                  letterSpacing: '1px'
                }}
              >
                <i className="fas fa-globe me-3"></i>
                Planets
              </h2>
              <span 
                className="badge fs-6 px-3 py-2 text-white"
                style={{
                  background: 'linear-gradient(45deg, #4a90e2, #5aa3f0)',
                  borderRadius: '20px'
                }}
              >
                {planets.length} Worlds & Systems
              </span>
            </div>
            <div className="row">
              {planets.map((planet, index) => renderItemCard(planet, index))}
            </div>
          </section>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0% { opacity: 0.5; }
          100% { opacity: 1; }
        }
        
        .card:hover img {
          transform: scale(1.05);
        }
        
        body {
          background: #0f0f23;
        }
      `}</style>
    </div>
  );
};

const App = () => {
  const { loading } = useStarWars();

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
            🌌 Loading the Galaxy... 🌌
          </h3>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100" style={{ background: '#0f0f23' }}>
      <Route path="#/" component={HomePage} exact />
      <Route path="#/favorites" component={FavoritesPage} exact />
      <Route path="#/people/" component={CharacterDetail} />
      <Route path="#/vehicles/" component={VehicleDetail} />
      <Route path="#/planets/" component={PlanetDetail} />
    </div>
  );
};

export default App;