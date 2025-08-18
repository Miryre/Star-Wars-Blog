import React, { useState } from 'react';
import { useStarWars } from '../context/StarWarsContext';

const SearchBar = () => {
  const { searchQuery, setSearchQuery, getFilteredItems } = useStarWars();
  const [showDropdown, setShowDropdown] = useState(false);

  // handle search input changes
  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    setShowDropdown(query.trim().length > 0);
  };

  // handle clicking on search result
  const handleResultClick = (item) => {
    // navigate to detail page
    window.location.hash = `#/${item.type}/${item.id}`;
    // clear search
    setSearchQuery('');
    setShowDropdown(false);
  };

  // get search results
  const searchResults = getFilteredItems();

  return (
    <div className="position-relative">
      {/* search input */}
      <div 
        className="input-group shadow-lg"
        style={{
          borderRadius: '25px',
          overflow: 'hidden',
          border: '1px solid rgba(74, 144, 226, 0.3)'
        }}
      >
        <span 
          className="input-group-text fw-bold"
          style={{
            background: 'linear-gradient(45deg, #4a90e2, #5aa3f0)',
            color: 'white',
            border: 'none',
            fontSize: '1.1rem'
          }}
        >
          🔍
        </span>
        <input
          type="text"
          className="form-control text-white fw-bold search-input"
          placeholder="Search characters, vehicles, planets..."
          value={searchQuery}
          onChange={handleSearchChange}
          onFocus={() => setShowDropdown(searchQuery.trim().length > 0)}
          onBlur={() => {
            // delay hiding dropdown to allow clicks
            setTimeout(() => setShowDropdown(false), 200);
          }}
          style={{
            background: 'linear-gradient(145deg, #1a1a2e 0%, #16213e 100%)',
            border: 'none',
            fontSize: '1rem',
            letterSpacing: '0.5px'
          }}
        />
        
        {/* CSS for placeholder styling */}
        <style dangerouslySetInnerHTML={{
          __html: `
            .search-input::placeholder {
              color: rgba(255, 255, 255, 0.7) !important;
              opacity: 1 !important;
            }
            .search-input::-webkit-input-placeholder {
              color: rgba(255, 255, 255, 0.7) !important;
              opacity: 1 !important;
            }
            .search-input::-moz-placeholder {
              color: rgba(255, 255, 255, 0.7) !important;
              opacity: 1 !important;
            }
            .search-input:-ms-input-placeholder {
              color: rgba(255, 255, 255, 0.7) !important;
              opacity: 1 !important;
            }
          `
        }} />
      </div>

      {/* autocomplete dropdown */}
      {showDropdown && searchResults.length > 0 && (
        <div 
          className="position-absolute w-100 shadow-lg"
          style={{ 
            zIndex: 1000, 
            maxHeight: '400px', 
            overflowY: 'auto',
            background: 'linear-gradient(145deg, #1a1a2e 0%, #16213e 100%)',
            border: '1px solid rgba(74, 144, 226, 0.3)',
            borderRadius: '20px',
            marginTop: '8px',
            backdropFilter: 'blur(20px)'
          }}
        >
          {searchResults.map((item, index) => (
            <div
              key={`${item.type}-${item.id}`}
              className="p-3 text-light"
              style={{ 
                cursor: 'pointer',
                borderBottom: index < searchResults.length - 1 ? '1px solid rgba(74, 144, 226, 0.2)' : 'none',
                transition: 'all 0.3s ease'
              }}
              onClick={() => handleResultClick(item)}
              onMouseEnter={(e) => {
                e.target.style.background = 'linear-gradient(45deg, rgba(74, 144, 226, 0.2), rgba(90, 163, 240, 0.2))';
                e.target.style.transform = 'translateX(5px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'transparent';
                e.target.style.transform = 'translateX(0)';
              }}
            >
              <div className="d-flex align-items-center">
                <div 
                  className="me-3 d-flex align-items-center justify-content-center"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, #4a90e2, #5aa3f0)',
                    fontSize: '1.2rem'
                  }}
                >
                  {item.type === 'people' && '👤'}
                  {item.type === 'vehicles' && '🚀'}
                  {item.type === 'planets' && '🪐'}
                </div>
                <div className="flex-grow-1">
                  <div 
                    className="fw-bold mb-1"
                    style={{ 
                      color: '#4a90e2',
                      fontSize: '1.1rem',
                      letterSpacing: '0.5px'
                    }}
                  >
                    {item.properties.name}
                  </div>
                  <small 
                    className="d-flex align-items-center"
                    style={{ 
                      color: 'rgba(255, 255, 255, 0.7)',
                      fontSize: '0.85rem'
                    }}
                  >
                    <span 
                      className="badge me-2"
                      style={{
                        background: 'linear-gradient(45deg, rgba(74, 144, 226, 0.3), rgba(90, 163, 240, 0.3))',
                        color: 'white',
                        fontSize: '0.7rem',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        borderRadius: '12px'
                      }}
                    >
                      {item.type === 'people' && 'Character'}
                      {item.type === 'vehicles' && 'Vehicle'}
                      {item.type === 'planets' && 'Planet'}
                    </span>
                    {item.type === 'people' && item.properties.gender}
                    {item.type === 'vehicles' && item.properties.vehicle_class}
                    {item.type === 'planets' && item.properties.climate}
                  </small>
                </div>
                <div>
                  <i 
                    className="fas fa-arrow-right"
                    style={{ 
                      color: '#4a90e2',
                      opacity: 0.7,
                      fontSize: '0.9rem'
                    }}
                  ></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* no results message */}
      {showDropdown && searchQuery.trim().length > 0 && searchResults.length === 0 && (
        <div 
          className="position-absolute w-100 shadow-lg"
          style={{ 
            zIndex: 1000,
            background: 'linear-gradient(145deg, #1a1a2e 0%, #16213e 100%)',
            border: '1px solid rgba(74, 144, 226, 0.3)',
            borderRadius: '20px',
            marginTop: '8px',
            backdropFilter: 'blur(20px)'
          }}
        >
          <div 
            className="p-4 text-center"
            style={{ color: 'rgba(255, 255, 255, 0.7)' }}
          >
            <div className="mb-3">
              <i 
                className="fas fa-search"
                style={{ 
                  fontSize: '2rem',
                  color: '#4a90e2',
                  opacity: 0.5
                }}
              ></i>
            </div>
            <div className="fw-bold mb-1" style={{ color: '#4a90e2' }}>
              No results found
            </div>
            <small>
              Try searching for a different character, vehicle, or planet
            </small>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;