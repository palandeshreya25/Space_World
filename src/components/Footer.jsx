import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-cosmic-dark border-t border-cosmic-purple/20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="mb-4"
            >
              <h3 className="text-2xl font-orbitron font-bold gradient-text mb-2">
                Cosmic Explorer
              </h3>
              <p className="text-gray-300 leading-relaxed max-w-md">
                Embark on an extraordinary journey through the cosmos. Discover planets, 
                explore deep space, and uncover the mysteries of our universe with our 
                interactive space exploration platform.
              </p>
            </motion.div>
            <div className="flex space-x-4">
              {[
                { name: 'GitHub', icon: 'github' },
                { name: 'Twitter', icon: 'twitter' },
                { name: 'Instagram', icon: 'instagram' },
                { name: 'LinkedIn', icon: 'linkedin' }
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href="#"
                  whileHover={{ scale: 1.1, color: '#6B73FF' }}
                  whileTap={{ scale: 0.95 }}
                  className="text-gray-400 hover:text-cosmic-purple transition-colors duration-300"
                  aria-label={social.name}
                >
                  <div className="w-8 h-8 bg-cosmic-blue/30 rounded-full flex items-center justify-center hover:bg-cosmic-purple/20 transition-colors duration-300">
                    <span className="text-sm font-bold">
                      {social.icon.charAt(0).toUpperCase()}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Navigation</h4>
            <ul className="space-y-2">
              {[
                { name: 'Home', id: 'hero' },
                { name: 'Solar System', id: 'solar-system' },
                { name: 'Space Facts', id: 'space-facts' },
                { name: 'Gallery', id: 'gallery' }
              ].map((link) => (
                <li key={link.name}>
                  <motion.button
                    whileHover={{ x: 5, color: '#6B73FF' }}
                    onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-gray-400 hover:text-cosmic-purple transition-colors duration-300 text-left"
                  >
                    {link.name}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2">
              {[
                'NASA Images',
                'Space News',
                'Astronomy Guide',
                'Planet Database'
              ].map((resource) => (
                <li key={resource}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 5, color: '#6B73FF' }}
                    className="text-gray-400 hover:text-cosmic-purple transition-colors duration-300"
                  >
                    {resource}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-cosmic-purple/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              <p>
                © {currentYear} Cosmic Explorer. Created with ❤️ by{' '}
                <motion.span
                  whileHover={{ color: '#6B73FF' }}
                  className="text-cosmic-purple font-semibold cursor-pointer"
                >
                  Shreya Palande
                </motion.span>
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(107, 115, 255, 0.8)' }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToTop}
              className="bg-cosmic-purple/60 hover:bg-cosmic-purple/80 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 border border-cosmic-purple/50 flex items-center space-x-2"
            >
              <span>Back to Top</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 10l7-7m0 0l7 7m-7-7v18"
                />
              </svg>
            </motion.button>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-gray-500 text-xs">
            All space images courtesy of NASA and Unsplash. This is an educational project 
            designed to inspire curiosity about space and astronomy.
          </p>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [-20, 20, -20], rotate: [0, 360, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 right-20 w-4 h-4 bg-cosmic-purple/30 rounded-full"
        />
        <motion.div
          animate={{ y: [20, -20, 20], rotate: [360, 0, 360] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-20 w-3 h-3 bg-blue-400/30 rounded-full"
        />
      </div>
    </footer>
  );
};

export default Footer;
