import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './App.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SolarSystemOverview from './components/SolarSystemOverview';
import DeepSpaceFacts from './components/DeepSpaceFacts';
import SpaceGallery from './components/SpaceGallery';
import FavoritesSection from './components/FavoritesSection';
import Footer from './components/Footer';
import StarField from './components/StarField';

function App() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('favoritePlanets');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  const addToFavorites = (planet) => {
    const updatedFavorites = [...favorites, planet];
    setFavorites(updatedFavorites);
    localStorage.setItem('favoritePlanets', JSON.stringify(updatedFavorites));
  };

  const removeFromFavorites = (planetId) => {
    const updatedFavorites = favorites.filter(planet => planet.id !== planetId);
    setFavorites(updatedFavorites);
    localStorage.setItem('favoritePlanets', JSON.stringify(updatedFavorites));
  };

  return (
    <div className="min-h-screen text-white relative">
      <StarField />
      <Navbar />
      
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <HeroSection />
        <SolarSystemOverview 
          favorites={favorites}
          addToFavorites={addToFavorites}
          removeFromFavorites={removeFromFavorites}
        />
        <DeepSpaceFacts />
        <SpaceGallery />
        {favorites.length > 0 && <FavoritesSection favorites={favorites} />}
      </motion.main>
      
      <Footer />
    </div>
  );
}

export default App;
