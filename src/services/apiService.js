// SWAPI base URL
const BASE_URL = 'https://www.swapi.tech/api';

// Helper function to fetch data from any endpoint
const fetchFromAPI = async (endpoint) => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    throw error;
  }
};

// Fetch all people from SWAPI
export const fetchPeople = async () => {
  const data = await fetchFromAPI('/people');
  return data.results;
};

// Fetch all vehicles from SWAPI  
export const fetchVehicles = async () => {
  const data = await fetchFromAPI('/vehicles');
  return data.results;
};

// Fetch all planets from SWAPI
export const fetchPlanets = async () => {
  const data = await fetchFromAPI('/planets');
  return data.results;
};

// Fetch detailed info for a specific item
export const fetchItemDetails = async (url) => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.result;
  } catch (error) {
    console.error('Error fetching item details:', error);
    throw error;
  }
};