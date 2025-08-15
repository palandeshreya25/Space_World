import React from 'react';
import { motion } from 'framer-motion';

const FavoritesSection = ({ favorites }) => {
  if (favorites.length === 0) return null;

  return (
    <section id="favorites" className="py-20 bg-gradient-to-b from-cosmic-light to-cosmic-dark">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-6 gradient-text">
            Your Favorite Planets
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Your personal collection of celestial bodies that captured your imagination.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {favorites.map((planet, index) => (
            <motion.div
              key={planet.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-cosmic-blue/30 backdrop-blur-sm rounded-xl p-6 border border-cosmic-purple/20 hover:border-cosmic-purple/50 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>

              <img
                src={planet.image}
                alt={planet.name}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />

              <h3 className="text-xl font-orbitron font-bold mb-2 text-white">
                {planet.name}
              </h3>
              
              <p className="text-gray-300 mb-3 text-sm leading-relaxed">
                {planet.description}
              </p>

              <div className="space-y-1">
                <p className="text-xs text-cosmic-purple font-semibold">
                  Distance: {planet.distance}
                </p>
                <p className="text-xs text-gray-400">
                  {planet.composition}
                </p>
              </div>

              <div className="mt-3 space-y-1">
                {planet.facts.slice(0, 2).map((fact, factIndex) => (
                  <div key={factIndex} className="flex items-center text-xs text-gray-300">
                    <span className="w-1.5 h-1.5 bg-cosmic-purple rounded-full mr-2 flex-shrink-0"></span>
                    {fact}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="bg-cosmic-blue/20 backdrop-blur-sm rounded-xl p-6 border border-cosmic-purple/20 inline-block">
            <p className="text-cosmic-purple font-semibold text-lg">
              You have {favorites.length} favorite planet{favorites.length !== 1 ? 's' : ''} in your collection!
            </p>
            <p className="text-gray-300 text-sm mt-2">
              Continue exploring to discover more celestial wonders.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FavoritesSection;
