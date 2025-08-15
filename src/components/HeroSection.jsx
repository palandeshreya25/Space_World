import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  const scrollToSolarSystem = () => {
    document.getElementById('solar-system')?.scrollIntoView({ behavior: 'smooth' });
  };

  const spaceStats = [
    { number: "13.8B", label: "Years Universe Age", icon: "🕒" },
    { number: "2T", label: "Galaxies Observable", icon: "🌌" },
    { number: "8", label: "Planets in Solar System", icon: "🪐" },
    { number: "∞", label: "Mysteries to Explore", icon: "🔭" }
  ];

  const featuredDiscoveries = [
    { title: "Exoplanet Kepler-452b", description: "Earth's cousin in space", icon: "🌍" },
    { title: "Black Hole Event Horizon", description: "First image captured 2019", icon: "⚫" },
    { title: "Gravitational Waves", description: "Ripples in spacetime detected", icon: "〰️" },
    { title: "Dark Matter Evidence", description: "27% of universe composition", icon: "🌑" }
  ];

  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden py-20">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-20 w-32 h-32 rounded-full bg-gradient-to-r from-cosmic-purple/20 to-transparent"
        />
        <motion.div
          animate={{ y: [-20, 20, -20] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-20 w-24 h-24 rounded-full bg-gradient-to-r from-blue-500/20 to-transparent"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-10 w-16 h-16 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20"
        />
        <motion.div
          animate={{ rotate: [0, 180, 360] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-32 right-32 w-20 h-20 rounded-full bg-gradient-to-r from-cyan-500/15 to-blue-500/15"
        />
      </div>

      <div className="container mx-auto px-6 text-center relative z-10 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-8"
        >
          <span className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30 text-purple-300 text-sm font-semibold tracking-wider uppercase">
            Cosmic Discovery Platform
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-9xl font-orbitron font-bold mb-8 gradient-text leading-tight"
        >
          Explore the Universe
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-xl md:text-2xl lg:text-3xl text-gray-200 mb-8 max-w-5xl mx-auto leading-relaxed"
        >
          Embark on an extraordinary journey through the cosmos. Discover distant worlds, 
          explore mysterious phenomena, uncover secrets of stellar evolution, witness cosmic collisions, 
          and understand the fundamental forces that shape our infinite universe.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-lg text-gray-400 mb-12 max-w-4xl mx-auto"
        >
          From the smallest subatomic particles to the largest galactic superclusters, 
          dive deep into astrophysics, planetary science, cosmology, and cutting-edge space technology. 
          Experience virtual exploration of nebulae, pulsars, quasars, and breakthrough scientific discoveries.
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
        >
          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 40px rgba(107, 115, 255, 0.6)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToSolarSystem}
            className="bg-gradient-to-r from-cosmic-purple to-blue-600 text-white px-12 py-4 rounded-full text-lg font-semibold hover:from-blue-600 hover:to-cosmic-purple transition-all duration-300 animate-pulse-glow min-w-48"
          >
            🚀 Start Journey
          </motion.button>
          
          <motion.button
            whileHover={{ 
              scale: 1.05,
              backgroundColor: "rgba(107, 115, 255, 0.1)"
            }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-purple-500/50 text-purple-300 px-12 py-4 rounded-full text-lg font-semibold hover:border-purple-400 transition-all duration-300 min-w-48"
          >
            🔭 Virtual Observatory
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
        >
          {spaceStats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.3 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center bg-gradient-to-b from-purple-900/20 to-blue-900/20 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-orbitron font-bold text-purple-300 mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-gray-400 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mb-12"
        >
          <h3 className="text-2xl md:text-3xl font-orbitron font-semibold text-purple-300 mb-8">
            Recent Space Discoveries
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDiscoveries.map((discovery, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.7 + index * 0.1 }}
                whileHover={{ scale: 1.03, y: -3 }}
                className="bg-gradient-to-br from-purple-800/10 to-blue-800/10 backdrop-blur-sm rounded-lg p-6 border border-blue-500/20 hover:border-purple-500/40 transition-all duration-300"
              >
                <div className="text-2xl mb-3">{discovery.icon}</div>
                <h4 className="text-lg font-semibold text-blue-300 mb-2">{discovery.title}</h4>
                <p className="text-gray-400 text-sm">{discovery.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-4 h-4 bg-white rounded-full opacity-60"
        />
        <motion.div
          animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-1/3 w-2 h-2 bg-cosmic-purple rounded-full opacity-80"
        />
        <motion.div
          animate={{ y: [-15, 15, -15], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-blue-400 rounded-full opacity-70"
        />
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
