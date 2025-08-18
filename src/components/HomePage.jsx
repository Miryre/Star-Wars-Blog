import React from 'react';
import { Route } from './routes';
import { useStarWars } from '../context/StarWarsContext';
import CharacterDetail from './CharacterDetail';

const HomePage = () => {
  const { people, vehicles, planets, favorites, addToFavorites, removeFromFavorites, isFavorite } = useStarWars();

  const handleFavoriteClick = (person) => {
    if (isFavorite(person)) {
      removeFromFavorites(person);
      console.log('Removed:', person.properties.name);
    } else {
      addToFavorites(person);
      console.log('Added:', person.properties.name);
    }
  };

  const handleLearnMore = (person) => {
    // Navigate to character detail page
    window.location.hash = `#/people/${person.id}`;
  };

  return (
    <div>
      <link 
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" 
        rel="stylesheet" 
      />
      
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <a href="#/" className="navbar-brand">
            <strong>Star Wars Blog</strong>
          </a>
          <div className="navbar-nav ms-auto">
            <a href="#/favorites" className="btn btn-outline-warning position-relative">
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

      {/* Main Content */}
      <div className="container mt-4">
        <div className="text-center mb-5">
          <h1 className="text-warning display-4">Star Wars Universe</h1>
          <p className="text-light lead">Explore characters, vehicles, and planets from a galaxy far, far away...</p>
        </div>
        
        {/* Characters Section */}
        <section className="mb-5">
          <h2 className="text-warning mb-4">Characters ({people.length})</h2>
          <div className="row">
            {people.map((person, index) => {
              const isPersonFavorite = isFavorite(person);
              return (
                <div key={index} className="col-12 col-md-6 col-lg-4 mb-4">
                  <div className="card bg-dark text-light h-100 border-secondary">
                    {/* Character Image Placeholder */}
                    <div 
                      className="bg-secondary d-flex align-items-center justify-content-center"
                      style={{ height: '250px', width: '100%' }}
                    >
                      <div className="text-center">
                        <div className="text-warning mb-2" style={{ fontSize: '3rem' }}>
                          {person.properties.gender === 'male' ? '👨' : 
                           person.properties.gender === 'female' ? '👩' : 
                           person.properties.name.includes('Droid') || person.properties.name.includes('3PO') || person.properties.name.includes('R2') ? '🤖' : '👤'}
                        </div>
                        <small className="text-muted">Star Wars Character</small>
                      </div>
                    </div>
                    
                    <div className="card-body">
                      <h5 className="card-title text-warning">{person.properties.name}</h5>
                      <p className="card-text">
                        <small className="text-muted">Gender: {person.properties.gender}</small><br />
                        <small className="text-muted">Hair: {person.properties.hair_color}</small><br />
                        <small className="text-muted">Eyes: {person.properties.eye_color}</small>
                      </p>
                      <div className="d-flex justify-content-between align-items-center mt-3">
                        <button 
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => handleLearnMore(person)}
                        >
                          Learn More!
                        </button>
                        <button 
                          className={`btn ${isPersonFavorite ? 'btn-warning' : 'btn-outline-warning'} btn-sm`}
                          onClick={() => handleFavoriteClick(person)}
                          title={isPersonFavorite ? 'Remove from favorites' : 'Add to favorites'}
                        >
                          {isPersonFavorite ? '❤️' : '🤍'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

const App = () => {
  const { loading } = useStarWars();

  if (loading) {
    return (
      <div className="bg-dark min-vh-100 d-flex justify-content-center align-items-center">
        <div className="text-center text-light">
          <div className="spinner-border text-warning mb-3" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p>Loading Star Wars data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-dark min-vh-100">
      <Route path="#/" component={HomePage} exact />
      <Route path="#/people/" component={CharacterDetail} />
    </div>
  );
};

export default App;