import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import spaceFactsData from '../data/spaceFacts.json';

const DeepSpaceFacts = () => {
  const [currentFact, setCurrentFact] = useState('');
  const [factIndex, setFactIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Facts', icon: '🌌', color: 'from-purple-500 to-blue-500' },
    { id: 'blackholes', name: 'Black Holes', icon: '⚫', color: 'from-gray-700 to-black' },
    { id: 'stars', name: 'Stars', icon: '⭐', color: 'from-yellow-400 to-orange-500' },
    { id: 'planets', name: 'Planets', icon: '🪐', color: 'from-blue-400 to-purple-500' },
    { id: 'galaxies', name: 'Galaxies', icon: '🌀', color: 'from-purple-600 to-pink-500' },
    { id: 'cosmic', name: 'Cosmic Phenomena', icon: '💫', color: 'from-cyan-400 to-blue-600' }
  ];

  const spaceTheories = [
    {
      title: "Multiverse Theory",
      description: "Multiple universes exist parallel to ours",
      probability: "Speculative",
      icon: "🔮"
    },
    {
      title: "Dark Energy Expansion",
      description: "Universe accelerating expansion",
      probability: "96% Confirmed",
      icon: "🚀"
    },
    {
      title: "Fermi Paradox",
      description: "Where are all the aliens?",
      probability: "Ongoing Mystery",
      icon: "👽"
    },
    {
      title: "Time Dilation Effects",
      description: "Time moves differently near massive objects",
      probability: "Proven",
      icon: "⏰"
    }
  ];

  const spaceRecords = [
    { record: "Hottest Place", value: "Core of a star: 100 million°C", icon: "🔥" },
    { record: "Coldest Place", value: "Boomerang Nebula: -272°C", icon: "❄️" },
    { record: "Fastest Object", value: "Light: 299,792,458 m/s", icon: "⚡" },
    { record: "Largest Structure", value: "Hercules-Corona Borealis Great Wall", icon: "🏗️" },
    { record: "Oldest Light", value: "Cosmic Microwave Background: 13.8B years", icon: "💡" },
    { record: "Smallest Star", value: "EBLM J0555-57Ab: 0.084 solar masses", icon: "✨" }
  ];

  useEffect(() => {
    setCurrentFact(spaceFactsData.spaceFacts[0]);
  }, []);

  const getRandomFact = () => {
    const randomIndex = Math.floor(Math.random() * spaceFactsData.spaceFacts.length);
    setFactIndex(randomIndex);
    setCurrentFact(spaceFactsData.spaceFacts[randomIndex]);
  };

  const getNextFact = () => {
    const nextIndex = (factIndex + 1) % spaceFactsData.spaceFacts.length;
    setFactIndex(nextIndex);
    setCurrentFact(spaceFactsData.spaceFacts[nextIndex]);
  };

  return (
    <section id="space-facts" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-10 left-10 w-64 h-64 rounded-full bg-gradient-to-r from-cosmic-purple/10 to-transparent"
        />
        <motion.div
          animate={{ rotate: -360, scale: [1.2, 1, 1.2] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-gradient-to-r from-blue-500/10 to-transparent"
        />
        <motion.div
          animate={{ x: [-50, 50, -50], y: [-30, 30, -30] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 w-32 h-32 rounded-full bg-gradient-to-r from-cyan-500/15 to-purple-500/15"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-orbitron font-bold mb-6 gradient-text">
            Deep Space Facts & Discoveries
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Explore mind-expanding facts about the universe, from quantum mechanics to cosmic structures, 
            theoretical physics to astronomical observations that challenge our understanding of reality.
          </p>
        </motion.div>

        <div className="mb-12">
          <h3 className="text-3xl font-orbitron font-semibold text-center text-purple-300 mb-8">
            Fact Categories
          </h3>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full border transition-all duration-300 ${
                  selectedCategory === category.id
                    ? `bg-gradient-to-r ${category.color} text-white border-transparent`
                    : 'border-purple-500/30 text-purple-300 hover:border-purple-400'
                }`}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-cosmic-blue/40 to-cosmic-purple/20 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-cosmic-purple/30 relative overflow-hidden"
          >
            <motion.div
              animate={{ x: [-100, 100, -100], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-r from-cosmic-purple/20 to-transparent rounded-full blur-xl"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-center mb-8">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="w-16 h-16 border-4 border-cosmic-purple/30 border-t-cosmic-purple rounded-full"
                />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={factIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-center"
                >
                  <p className="text-xl md:text-2xl text-gray-100 leading-relaxed mb-8 font-light">
                    {currentFact}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap justify-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(107, 115, 255, 0.8)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={getRandomFact}
                  className="bg-cosmic-purple/60 hover:bg-cosmic-purple/80 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 border border-cosmic-purple/50"
                >
                  🎲 Random Fact
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(59, 130, 246, 0.8)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={getNextFact}
                  className="bg-blue-600/60 hover:bg-blue-600/80 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 border border-blue-500/50"
                >
                  ➡️ Next Fact
                </motion.button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <p className="text-cosmic-purple font-semibold text-lg">
              Fact {factIndex + 1} of {spaceFactsData.spaceFacts.length} 🚀
            </p>
            <div className="w-80 h-3 bg-cosmic-dark/50 rounded-full mx-auto mt-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((factIndex + 1) / spaceFactsData.spaceFacts.length) * 100}%` }}
                transition={{ duration: 0.5 }}
                className="h-full bg-gradient-to-r from-cosmic-purple to-blue-500 rounded-full"
              />
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-orbitron font-semibold text-purple-300 mb-8 text-center">
              🧠 Space Theories & Mysteries
            </h3>
            <div className="space-y-6">
              {spaceTheories.map((theory, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-3xl">{theory.icon}</div>
                    <div className="flex-1">
                      <h4 className="text-xl font-semibold text-blue-300 mb-2">{theory.title}</h4>
                      <p className="text-gray-300 mb-3">{theory.description}</p>
                      <span className="inline-block px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-sm font-medium">
                        {theory.probability}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-orbitron font-semibold text-cyan-300 mb-8 text-center">
              🏆 Cosmic Records
            </h3>
            <div className="grid gap-4">
              {spaceRecords.map((record, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.03, y: -2 }}
                  className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 backdrop-blur-sm rounded-lg p-5 border border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-300"
                >
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{record.icon}</div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-cyan-300">{record.record}</h4>
                      <p className="text-gray-300 text-sm">{record.value}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DeepSpaceFacts;
