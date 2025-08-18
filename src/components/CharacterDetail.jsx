import React, { useState, useEffect } from 'react';
import { useStarWars } from '../context/StarWarsContext';
import { useRouter } from './routes';

const CharacterDetail = () => {
  const { currentPath } = useRouter();
  const { people, favorites, addToFavorites, removeFromFavorites, isFavorite } = useStarWars();
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);

  // extract character id from url (#/people/1)
  const characterId = currentPath.split('/')[2];

  useEffect(() => {
    const fetchCharacterDetails = async () => {
      setLoading(true);
      try {
        // find character in our existing data first
        const existingCharacter = people.find(person => person.id === characterId);
        
        if (existingCharacter) {
          setCharacter(existingCharacter);
        } else {
          // fetch from api if not found
          const response = await fetch(`https://www.swapi.tech/api/people/${characterId}`);
          const data = await response.json();
          
          const characterData = {
            ...data.result,
            type: 'people',
            id: characterId,
            imageUrl: `https://starwars-visualguide.com/assets/img/characters/${characterId}.jpg`
          };
          
          setCharacter(characterData);
        }
      } catch (error) {
        console.error('Error fetching character:', error);
      } finally {
        setLoading(false);
      }
    };

    if (characterId) {
      fetchCharacterDetails();
    }
  }, [characterId, people]);

  const handleFavoriteClick = () => {
    if (isFavorite(character)) {
      removeFromFavorites(character);
    } else {
      addToFavorites(character);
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
            🌌 Loading Character... 🌌
          </h3>
        </div>
      </div>
    );
  }

  if (!character) {
    return (
      <div 
        className="min-vh-100 d-flex justify-content-center align-items-center"
        style={{
          background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)'
        }}
      >
        <div className="text-center text-light">
          <h2 className="mb-4">Character not found</h2>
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

  const isCharacterFavorite = isFavorite(character);
  const imageSeed = character.id || characterId;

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

      {/* character details */}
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
              {/* character image */}
              <div 
                className="position-relative overflow-hidden shadow-lg"
                style={{ borderRadius: '20px' }}
              >
                <img 
                  src={`https://picsum.photos/seed/${imageSeed}/600/800`}
                  className="w-100"
                  alt={character.properties.name}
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

                {/* character type badge */}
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
                  👤 CHARACTER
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
                    {character.properties.name}
                  </h1>
                  <button 
                    className={`btn btn-lg fw-bold ${isCharacterFavorite ? 'text-white' : 'text-white'}`}
                    style={{
                      background: isCharacterFavorite ? 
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
                    {isCharacterFavorite ? (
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
                    <i className="fas fa-user me-3"></i>
                    Character Details
                  </h3>
                  
                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <strong className="text-white">
                          <i className="fas fa-ruler-vertical me-2" style={{ color: '#4a90e2' }}></i>
                          Height:
                        </strong>
                        <div className="text-white mt-1">{character.properties.height} cm</div>
                      </div>
                      <div className="mb-3">
                        <strong className="text-white">
                          <i className="fas fa-weight me-2" style={{ color: '#4a90e2' }}></i>
                          Mass:
                        </strong>
                        <div className="text-white mt-1">{character.properties.mass} kg</div>
                      </div>
                      <div className="mb-3">
                        <strong className="text-white">
                          <i className="fas fa-palette me-2" style={{ color: '#4a90e2' }}></i>
                          Hair Color:
                        </strong>
                        <div className="text-white mt-1">{character.properties.hair_color}</div>
                      </div>
                      <div className="mb-3">
                        <strong className="text-white">
                          <i className="fas fa-paint-brush me-2" style={{ color: '#4a90e2' }}></i>
                          Skin Color:
                        </strong>
                        <div className="text-white mt-1">{character.properties.skin_color}</div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <strong className="text-white">
                          <i className="fas fa-eye me-2" style={{ color: '#4a90e2' }}></i>
                          Eye Color:
                        </strong>
                        <div className="text-white mt-1">{character.properties.eye_color}</div>
                      </div>
                      <div className="mb-3">
                        <strong className="text-white">
                          <i className="fas fa-calendar me-2" style={{ color: '#4a90e2' }}></i>
                          Birth Year:
                        </strong>
                        <div className="text-white mt-1">{character.properties.birth_year}</div>
                      </div>
                      <div className="mb-3">
                        <strong className="text-white">
                          <i className="fas fa-venus-mars me-2" style={{ color: '#4a90e2' }}></i>
                          Gender:
                        </strong>
                        <div className="text-white mt-1">{character.properties.gender}</div>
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

export default CharacterDetail;