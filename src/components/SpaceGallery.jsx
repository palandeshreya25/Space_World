import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SpaceGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const handleImageError = (e, title) => {
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 300;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, 400, 300);
    gradient.addColorStop(0, '#6B73FF');
    gradient.addColorStop(1, '#9B59B6');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 400, 300);
    
    ctx.fillStyle = 'white';
    ctx.font = '24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(title, 200, 150);
    
    e.target.src = canvas.toDataURL();
  };

  const spaceImages = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&h=600&fit=crop',
      title: 'Spiral Galaxy',
      description: 'A magnificent spiral galaxy with billions of stars'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=800&h=600&fit=crop',
      title: 'Earth from Space',
      description: 'Our beautiful blue planet as seen from orbit'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=800&h=600&fit=crop',
      title: 'Nebula Formation',
      description: 'A stunning nebula where new stars are born'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop',
      title: 'Mars Landscape',
      description: 'The rugged, red terrain of the Red Planet'
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&h=600&fit=crop',
      title: 'Deep Space',
      description: 'The vast expanse of the cosmos filled with stars'
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1554629947-334ff61d85dc?w=800&h=600&fit=crop',
      title: 'Space Station',
      description: 'Advanced space technology orbiting Earth'
    },
    {
      id: 7,
      url: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800&h=600&fit=crop',
      title: 'Milky Way Galaxy',
      description: 'Our home galaxy stretching across the night sky'
    },
    {
      id: 8,
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
      title: 'Saturn and Rings',
      description: 'The magnificent ringed planet Saturn'
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-cosmic-dark to-cosmic-light">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-6 gradient-text">
            Space Gallery
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Immerse yourself in breathtaking images from across the universe, captured by space telescopes and astronauts.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {spaceImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group cursor-pointer"
              onClick={() => setSelectedImage(image)}
            >
              <div className="relative overflow-hidden rounded-xl bg-cosmic-blue/20 backdrop-blur-sm border border-cosmic-purple/20 hover:border-cosmic-purple/50 transition-all duration-300">
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  onError={(e) => handleImageError(e, image.title)}
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-cosmic-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-semibold text-lg mb-1">
                      {image.title}
                    </h3>
                    <p className="text-gray-300 text-sm">
                      {image.description}
                    </p>
                  </div>
                </div>

                <div className="absolute inset-0 bg-cosmic-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                  >
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="max-w-4xl max-h-full bg-cosmic-dark rounded-xl overflow-hidden border border-cosmic-purple/30"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="w-full h-auto max-h-[70vh] object-contain"
              />
              <div className="p-6">
                <h3 className="text-2xl font-orbitron font-bold text-white mb-2">
                  {selectedImage.title}
                </h3>
                <p className="text-gray-300">
                  {selectedImage.description}
                </p>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="mt-4 bg-cosmic-purple hover:bg-cosmic-purple/80 text-white px-6 py-2 rounded-full transition-colors duration-300"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default SpaceGallery;
