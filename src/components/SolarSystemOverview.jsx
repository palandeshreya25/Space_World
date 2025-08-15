import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import planetsData from '../data/planets.json';

const SolarSystemOverview = ({ favorites, addToFavorites, removeFromFavorites }) => {
  const scrollRef = useRef(null);
  const [dragStart, setDragStart] = useState(null);

  const handleDragStart = (e) => {
    setDragStart(e.clientX);
  };

  const handleDragEnd = (e) => {
    if (!dragStart) return;
    
    const dragDistance = e.clientX - dragStart;
    const scrollAmount = dragDistance * 2;
    
    if (scrollRef.current) {
      scrollRef.current.scrollLeft -= scrollAmount;
    }
    
    setDragStart(null);
  };

  const isFavorite = (planetId) => {
    return favorites.some(fav => fav.id === planetId);
  };

  const handleFavoriteToggle = (planet) => {
    if (isFavorite(planet.id)) {
      removeFromFavorites(planet.id);
    } else {
      addToFavorites(planet);
    }
  };

  const handleImageError = (e, planetName) => {
    // Fallback to a solid color background with planet initial
    e.target.style.display = 'none';
    e.target.nextSibling.style.display = 'flex';
  };

  return (
    <section id="solar-system" className="py-20 bg-gradient-to-b from-cosmic-dark to-cosmic-light">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-6 gradient-text">
            Solar System Overview
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover the eight planets of our solar system, each with unique characteristics and mysteries waiting to be explored.
          </p>
        </motion.div>

        {/* Horizontal scrollable planet cards */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex space-x-6 overflow-x-auto pb-6 cursor-grab active:cursor-grabbing horizontal-scroll"
            style={{ scrollBehavior: 'smooth', scrollbarWidth: 'thin' }}
            onMouseDown={handleDragStart}
            onMouseUp={handleDragEnd}
            onMouseLeave={handleDragEnd}
          >
            {planetsData.planets.map((planet, index) => (
              <motion.div
                key={planet.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="flex-shrink-0 w-80 bg-cosmic-blue/30 backdrop-blur-sm rounded-xl p-6 border border-cosmic-purple/20 hover:border-cosmic-purple/50 transition-all duration-300"
              >
                <div className="relative mb-4">
                  <img
                    src={planet.image}
                    alt={planet.name}
                    className="w-full h-48 object-cover rounded-lg"
                    draggable={false}
                    onError={(e) => handleImageError(e, planet.name)}
                  />
                  {/* Fallback placeholder */}
                  <div 
                    className="w-full h-48 bg-gradient-to-br from-cosmic-purple/50 to-cosmic-blue/50 rounded-lg items-center justify-center hidden"
                    style={{ display: 'none' }}
                  >
                    <div className="text-center">
                      <div className="text-6xl font-orbitron font-bold text-white mb-2">
                        {planet.name.charAt(0)}
                      </div>
                      <div className="text-sm text-gray-300">{planet.name}</div>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleFavoriteToggle(planet)}
                    className={`absolute top-2 right-2 p-2 rounded-full transition-all duration-300 ${
                      isFavorite(planet.id)
                        ? 'bg-red-500 text-white'
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    <svg
                      className="w-5 h-5"
                      fill={isFavorite(planet.id) ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </motion.button>
                </div>

                <h3 className="text-2xl font-orbitron font-bold mb-2 text-white">
                  {planet.name}
                </h3>
                
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {planet.description}
                </p>

                <div className="space-y-2 mb-4">
                  <p className="text-sm text-cosmic-purple font-semibold">
                    Distance: {planet.distance}
                  </p>
                  <p className="text-sm text-gray-400">
                    {planet.composition}
                  </p>
                </div>

                <div className="space-y-1">
                  {planet.facts.map((fact, factIndex) => (
                    <div key={factIndex} className="flex items-center text-sm text-gray-300">
                      <span className="w-2 h-2 bg-cosmic-purple rounded-full mr-2 flex-shrink-0"></span>
                      {fact}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Scroll indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {planetsData.planets.map((_, index) => (
              <div
                key={index}
                className="w-2 h-2 bg-cosmic-purple/30 rounded-full"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolarSystemOverview;
