import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchPeople, fetchVehicles, fetchPlanets, fetchItemDetails } from '../services/apiService';

// shared storage 
const StarWarsContext = createContext();

//accessing component data //custom hook
export const useStarWars = () => {
    const context = useContext(StarWarsContext);
    if (!context) {
        throw new Error('useStarWars must be used within a StarWarsProvider');
    }
    return context;
};

export const StarWarsProvider = ({children}) => {
    // where blog data is being stored or data organization
    const [people, setPeople] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [planets, setPlanets] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState(''); // new search state

    // loading or getting favorites when app starts local storage logic
    useEffect(() => {
        const savedFavorites = localStorage.getItem('starwars-favorites');
        if (savedFavorites) {
            setFavorites(JSON.parse(savedFavorites));
        }
        
        // check if we have cached data to prevent refetching
        loadOrFetchData();
    }, []);

    // saving or storing changed favorites
    useEffect(() => {
        localStorage.setItem('starwars-favorites', JSON.stringify(favorites));
    }, [favorites]);

    // function to load cached data or fetch fresh data if cache is empty/expired
    const loadOrFetchData = async () => {
        setLoading(true);
        
        // check if we have cached data and its not too old (24 hours)
        const cachedData = localStorage.getItem('starwars-api-data');
        const cacheTimestamp = localStorage.getItem('starwars-cache-timestamp');
        const oneDayInMs = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
        
        if (cachedData && cacheTimestamp) {
            const isRecent = (Date.now() - parseInt(cacheTimestamp)) < oneDayInMs;
            
            if (isRecent) {
                // use cached data - no api calls needed!
                console.log('Using cached data - no API calls needed! 🚀');
                const data = JSON.parse(cachedData);
                setPeople(data.people || []);
                setVehicles(data.vehicles || []);
                setPlanets(data.planets || []);
                setLoading(false);
                return;
            }
        }
        
        // no cache or cache is old - fetch fresh data
        console.log('Fetching fresh data from API...');
        await fetchAllData();
    };

    // function to fetch all data from swapi and cache it
    const fetchAllData = async () => {
        try {
            // get basic data for all three categories at the same time using promise all for speed
            const [peopleData, vehiclesData, planetsData] = await Promise.all([
                fetchPeople(),
                fetchVehicles(), 
                fetchPlanets()
            ]);

            // process people data - get full details for each person
            const peopleWithDetails = await Promise.all(
                peopleData.map(async (person) => {
                    try {
                        const details = await fetchItemDetails(person.url);
                        return {
                            ...details,
                            type: 'people',
                            id: person.uid,
                            imageUrl: `https://starwars-visualguide.com/assets/img/characters/${person.uid}.jpg`
                        };
                    } catch (error) {
                        // fallback data if api fails for this person
                        return {
                            properties: { 
                                name: person.name || `Character ${person.uid}`, 
                                gender: 'Unknown', 
                                hair_color: 'Unknown', 
                                eye_color: 'Unknown' 
                            },
                            type: 'people',
                            id: person.uid,
                            imageUrl: `https://starwars-visualguide.com/assets/img/characters/${person.uid}.jpg`
                        };
                    }
                })
            );

            // process vehicles data - limit to 6 so page doesnt get too long
            const vehiclesWithDetails = await Promise.all(
                vehiclesData.slice(0, 6).map(async (vehicle) => {
                    try {
                        const details = await fetchItemDetails(vehicle.url);
                        return {
                            ...details,
                            type: 'vehicles',
                            id: vehicle.uid,
                            imageUrl: `https://starwars-visualguide.com/assets/img/vehicles/${vehicle.uid}.jpg`
                        };
                    } catch (error) {
                        // fallback data if api fails for this vehicle
                        return {
                            properties: { 
                                name: vehicle.name || `Vehicle ${vehicle.uid}`, 
                                model: 'Unknown', 
                                vehicle_class: 'Unknown',
                                manufacturer: 'Unknown'
                            },
                            type: 'vehicles',
                            id: vehicle.uid,
                            imageUrl: `https://starwars-visualguide.com/assets/img/vehicles/${vehicle.uid}.jpg`
                        };
                    }
                })
            );

            // process planets data - limit to 6 so page doesnt get too long
            const planetsWithDetails = await Promise.all(
                planetsData.slice(0, 6).map(async (planet) => {
                    try {
                        const details = await fetchItemDetails(planet.url);
                        return {
                            ...details,
                            type: 'planets',
                            id: planet.uid,
                            imageUrl: `https://starwars-visualguide.com/assets/img/planets/${planet.uid}.jpg`
                        };
                    } catch (error) {
                        // fallback data if api fails for this planet
                        return {
                            properties: { 
                                name: planet.name || `Planet ${planet.uid}`, 
                                climate: 'Unknown', 
                                population: 'Unknown',
                                terrain: 'Unknown'
                            },
                            type: 'planets',
                            id: planet.uid,
                            imageUrl: `https://starwars-visualguide.com/assets/img/planets/${planet.uid}.jpg`
                        };
                    }
                })
            );

            // store all the processed data in state
            setPeople(peopleWithDetails);
            setVehicles(vehiclesWithDetails);
            setPlanets(planetsWithDetails);

            // cache the data in localStorage to prevent future api calls
            const dataToCache = {
                people: peopleWithDetails,
                vehicles: vehiclesWithDetails,
                planets: planetsWithDetails
            };
            localStorage.setItem('starwars-api-data', JSON.stringify(dataToCache));
            localStorage.setItem('starwars-cache-timestamp', Date.now().toString());

            // debug message to see how much data we got
            console.log('Fresh data fetched and cached! 💾', {
                people: peopleWithDetails.length,
                vehicles: vehiclesWithDetails.length,
                planets: planetsWithDetails.length
            });

        } catch (error) {
            console.error('Error fetching data:', error);
            // use completely fallback data if everything fails
            setPeople([
                {
                    properties: { name: 'Luke Skywalker', gender: 'male', hair_color: 'blond', eye_color: 'blue' },
                    type: 'people',
                    id: '1',
                    imageUrl: 'https://starwars-visualguide.com/assets/img/characters/1.jpg'
                },
                {
                    properties: { name: 'Darth Vader', gender: 'male', hair_color: 'none', eye_color: 'yellow' },
                    type: 'people',
                    id: '4',
                    imageUrl: 'https://starwars-visualguide.com/assets/img/characters/4.jpg'
                }
            ]);
            setVehicles([]);
            setPlanets([]);
        } finally {
            setLoading(false); // always stop loading no matter what happens
        }
    };

    // search functionality - filter all items by search query
    const getAllItems = () => {
        return [...people, ...vehicles, ...planets];
    };

    const getFilteredItems = () => {
        if (!searchQuery.trim()) return [];
        
        const allItems = getAllItems();
        return allItems.filter(item => 
            item.properties.name.toLowerCase().includes(searchQuery.toLowerCase())
        ).slice(0, 5); // limit to 5 results for autocomplete
    };

    //favorite functions

    //adding an item to favorites
    const addToFavorites = (item) => {
        console.log('Adding to favorites:', item.properties.name);
        if (!favorites.find(fav => fav.id === item.id && fav.type === item.type)) {
            setFavorites([...favorites, item]);
        }
    };

    // removing item from favs
    const removeFromFavorites = (item) => {
        console.log('Removing from favorites:', item.properties.name);
        setFavorites(favorites.filter(fav => !(fav.id === item.id && fav.type === item.type)));
    };

    // checking if item is already faved
    const isFavorite = (item) => {
        return favorites.some(fav => fav.id === item.id && fav.type === item.type);
    };

    //whats being shared with components
    const value = {
        people,
        vehicles,
        planets,
        favorites,
        loading,
        searchQuery,
        setSearchQuery,
        getFilteredItems,
        setPeople,
        setVehicles,
        setPlanets,
        setLoading,
        addToFavorites,
        removeFromFavorites,
        isFavorite
    };

    return (
        <StarWarsContext.Provider value={value}>
            {children}
        </StarWarsContext.Provider>
    );
};