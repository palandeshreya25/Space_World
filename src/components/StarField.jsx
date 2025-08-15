import React, { useEffect, useState } from 'react';

const StarField = () => {
  const [stars, setStars] = useState([]);
  const [shootingStars, setShootingStars] = useState([]);
  const [planets, setPlanets] = useState([]);
  const [asteroids, setAsteroids] = useState([]);
  const [galaxies, setGalaxies] = useState([]);

  useEffect(() => {
    const generateStars = () => {
      const starArray = [];
      for (let i = 0; i < 300; i++) {
        starArray.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 3 + 0.5,
          opacity: Math.random() * 0.9 + 0.1,
          animationDelay: Math.random() * 5,
          type: Math.random() > 0.85 ? 'broken' : Math.random() > 0.7 ? 'pulsing' : 'normal',
          color: Math.random() > 0.85 ? 'red' : Math.random() > 0.7 ? 'purple' : Math.random() > 0.5 ? 'blue' : Math.random() > 0.3 ? 'yellow' : 'white',
          twinkleSpeed: Math.random() * 3 + 2
        });
      }
      setStars(starArray);
    };

    const generateShootingStars = () => {
      const shootingArray = [];
      for (let i = 0; i < 5; i++) {
        shootingArray.push({
          id: i,
          delay: Math.random() * 15 + 3,
          duration: Math.random() * 2 + 1,
          color: Math.random() > 0.7 ? '#00ff88' : Math.random() > 0.4 ? '#ff6b6b' : '#ffffff'
        });
      }
      setShootingStars(shootingArray);
    };

    const generatePlanets = () => {
      const planetArray = [];
      const planetColors = [
        { primary: '#ff6b6b', secondary: '#ff8e8e' }, // Mars-like
        { primary: '#4ecdc4', secondary: '#45b7aa' }, // Ocean world
        { primary: '#ffe66d', secondary: '#ffdd44' }, // Desert world
        { primary: '#a8e6cf', secondary: '#88d8a3' }, // Forest world
        { primary: '#ffd93d', secondary: '#ffcc02' }, // Gas giant
        { primary: '#6c5ce7', secondary: '#5f3dc4' }, // Purple world
        { primary: '#fd79a8', secondary: '#e84393' }, // Pink world
        { primary: '#00b894', secondary: '#00a085' }  // Teal world
      ];

      for (let i = 0; i < 8; i++) {
        const colorSet = planetColors[i % planetColors.length];
        planetArray.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 80 + 30,
          ...colorSet,
          rings: Math.random() > 0.6,
          moons: Math.random() > 0.5 ? Math.floor(Math.random() * 3) + 1 : 0,
          rotationSpeed: Math.random() * 20 + 10,
          orbitSpeed: Math.random() * 30 + 20
        });
      }
      setPlanets(planetArray);
    };

    const generateAsteroids = () => {
      const asteroidArray = [];
      for (let i = 0; i < 25; i++) {
        asteroidArray.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 8 + 2,
          opacity: Math.random() * 0.7 + 0.3,
          rotationSpeed: Math.random() * 10 + 5,
          driftSpeed: Math.random() * 40 + 20
        });
      }
      setAsteroids(asteroidArray);
    };

    const generateGalaxies = () => {
      const galaxyArray = [];
      for (let i = 0; i < 3; i++) {
        galaxyArray.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 150 + 100,
          opacity: Math.random() * 0.3 + 0.1,
          rotationSpeed: Math.random() * 60 + 30,
          type: Math.random() > 0.5 ? 'spiral' : 'elliptical'
        });
      }
      setGalaxies(galaxyArray);
    };

    generateStars();
    generateShootingStars();
    generatePlanets();
    generateAsteroids();
    generateGalaxies();
  }, []);

  const getStarColor = (color) => {
    switch (color) {
      case 'red': return '#ff6b6b';
      case 'purple': return '#9B59B6';
      case 'blue': return '#6B73FF';
      case 'yellow': return '#f1c40f';
      default: return '#ffffff';
    }
  };

  return (
    <div className="universe-container">
      <style jsx>{`
        .universe-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: radial-gradient(ellipse at center, #0a0a2e 0%, #16213e 30%, #0f3460 60%, #000000 100%);
          overflow: hidden;
          z-index: -1;
          pointer-events: none;
        }

        .stars {
          position: absolute;
          width: 100%;
          height: 100%;
        }

        .star {
          position: absolute;
          border-radius: 50%;
          animation: twinkle 4s infinite;
        }

        .star.pulsing {
          animation: pulse 3s infinite;
        }

        .star.broken {
          animation: flicker 2s infinite;
        }

        @keyframes twinkle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(0.8); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.2); }
        }

        @keyframes flicker {
          0%, 100% { opacity: 1; }
          25% { opacity: 0.2; }
          50% { opacity: 0.8; }
          75% { opacity: 0.1; }
        }

        .shooting-star {
          position: absolute;
          width: 2px;
          height: 2px;
          background: linear-gradient(-45deg, transparent, #ffffff, transparent);
          border-radius: 50%;
          animation: shoot 3s infinite;
          opacity: 0;
        }

        @keyframes shoot {
          0% {
            opacity: 0;
            transform: translateX(-100vw) translateY(100vh);
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translateX(100vw) translateY(-100vh);
          }
        }

        .planet {
          position: absolute;
          border-radius: 50%;
          animation: planetOrbit 30s infinite linear;
          filter: drop-shadow(0 0 20px rgba(255, 255, 255, 0.3));
        }

        .planet::before {
          content: '';
          position: absolute;
          top: 10%;
          left: 20%;
          width: 30%;
          height: 30%;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          filter: blur(2px);
        }

        .planet-rings {
          position: absolute;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          top: -30%;
          left: -30%;
          width: 160%;
          height: 160%;
          animation: ringRotate 15s infinite linear;
        }

        @keyframes planetOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes ringRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .moon {
          position: absolute;
          border-radius: 50%;
          background: #c0c0c0;
          animation: moonOrbit 5s infinite linear;
        }

        @keyframes moonOrbit {
          from { transform: rotate(0deg) translateX(40px) rotate(0deg); }
          to { transform: rotate(360deg) translateX(40px) rotate(-360deg); }
        }

        .asteroid {
          position: absolute;
          background: #8b7355;
          border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          animation: asteroidDrift 20s infinite linear;
          opacity: 0.6;
        }

        @keyframes asteroidDrift {
          from { transform: translateX(-50px) rotate(0deg); }
          to { transform: translateX(calc(100vw + 50px)) rotate(360deg); }
        }

        .galaxy {
          position: absolute;
          border-radius: 50%;
          animation: galaxyRotate 60s infinite linear;
        }

        .galaxy.spiral {
          background: radial-gradient(ellipse at center, 
            transparent 10%, 
            rgba(138, 43, 226, 0.1) 20%, 
            transparent 30%,
            rgba(75, 0, 130, 0.1) 40%,
            transparent 50%,
            rgba(138, 43, 226, 0.05) 60%,
            transparent 70%
          );
        }

        .galaxy.elliptical {
          background: radial-gradient(ellipse at center, 
            rgba(255, 215, 0, 0.1) 0%, 
            rgba(255, 165, 0, 0.05) 30%, 
            transparent 60%
          );
        }

        @keyframes galaxyRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .nebula {
          position: absolute;
          border-radius: 50%;
          filter: blur(3px);
          animation: nebulaDrift 40s infinite ease-in-out;
        }

        .nebula-1 {
          width: 300px;
          height: 200px;
          background: radial-gradient(ellipse at center, rgba(255, 20, 147, 0.2), transparent);
          top: 20%;
          left: 10%;
        }

        .nebula-2 {
          width: 250px;
          height: 180px;
          background: radial-gradient(ellipse at center, rgba(0, 191, 255, 0.15), transparent);
          top: 60%;
          right: 15%;
        }

        .nebula-3 {
          width: 400px;
          height: 150px;
          background: radial-gradient(ellipse at center, rgba(50, 205, 50, 0.1), transparent);
          bottom: 30%;
          left: 40%;
        }

        .nebula-4 {
          width: 180px;
          height: 120px;
          background: radial-gradient(ellipse at center, rgba(255, 140, 0, 0.2), transparent);
          top: 40%;
          right: 40%;
        }

        @keyframes nebulaDrift {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .cosmic-particles {
          position: absolute;
          width: 100%;
          height: 100%;
        }

        .cosmic-particle {
          position: absolute;
          width: 1px;
          height: 1px;
          background: rgba(255, 255, 255, 0.5);
          border-radius: 50%;
          animation: particleFloat 12s infinite ease-in-out;
        }

        @keyframes particleFloat {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0; }
          25% { opacity: 1; }
          50% { transform: translateY(-30px) translateX(20px); opacity: 0.8; }
          75% { opacity: 1; }
        }

        .distant-sun {
          position: absolute;
          top: 10%;
          right: 10%;
          width: 60px;
          height: 60px;
          background: radial-gradient(circle, #ffeb3b 0%, #ff9800 50%, transparent 100%);
          border-radius: 50%;
          filter: blur(1px);
          animation: sunPulse 8s infinite;
        }

        @keyframes sunPulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.1); opacity: 1; }
        }

        .black-hole {
          position: absolute;
          width: 80px;
          height: 80px;
          background: radial-gradient(circle, #000000 30%, rgba(138, 43, 226, 0.3) 60%, transparent 100%);
          border-radius: 50%;
          animation: blackHoleWarp 10s infinite;
          filter: blur(1px);
        }

        @keyframes blackHoleWarp {
          0%, 100% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.2) rotate(180deg); }
        }

        .comet {
          position: absolute;
          width: 4px;
          height: 4px;
          background: #ffffff;
          border-radius: 50%;
          animation: cometPath 25s infinite linear;
        }

        .comet::after {
          content: '';
          position: absolute;
          width: 100px;
          height: 2px;
          background: linear-gradient(90deg, rgba(255, 255, 255, 0.8), transparent);
          top: 50%;
          left: -100px;
          transform: translateY(-50%);
        }

        @keyframes cometPath {
          0% { transform: translateX(-200px) translateY(100vh); }
          100% { transform: translateX(calc(100vw + 200px)) translateY(-100px); }
        }
      `}</style>

      {galaxies.map(galaxy => (
        <div
          key={`galaxy-${galaxy.id}`}
          className={`galaxy ${galaxy.type}`}
          style={{
            left: `${galaxy.x}%`,
            top: `${galaxy.y}%`,
            width: `${galaxy.size}px`,
            height: `${galaxy.size * 0.6}px`,
            opacity: galaxy.opacity,
            animationDuration: `${galaxy.rotationSpeed}s`
          }}
        />
      ))}

      <div className="nebula nebula-1" />
      <div className="nebula nebula-2" />
      <div className="nebula nebula-3" />
      <div className="nebula nebula-4" />

      <div className="stars">
        {/* Enhanced starfield */}
        {stars.map(star => (
          <div
            key={star.id}
            className={`star ${star.type}`}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: getStarColor(star.color),
              opacity: star.opacity,
              animationDelay: `${star.animationDelay}s`,
              animationDuration: `${star.twinkleSpeed}s`,
              boxShadow: `0 0 ${star.size * 2}px ${getStarColor(star.color)}`
            }}
          />
        ))}

        {planets.map(planet => (
          <div key={`planet-${planet.id}`}>
            <div
              className="planet"
              style={{
                left: `${planet.x}%`,
                top: `${planet.y}%`,
                width: `${planet.size}px`,
                height: `${planet.size}px`,
                background: `radial-gradient(circle at 30% 30%, ${planet.secondary}, ${planet.primary})`,
                animationDuration: `${planet.orbitSpeed}s`
              }}
            >
              {planet.rings && (
                <div className="planet-rings" />
              )}
              {Array.from({ length: planet.moons }).map((_, moonIndex) => (
                <div
                  key={`moon-${planet.id}-${moonIndex}`}
                  className="moon"
                  style={{
                    width: `${planet.size * 0.2}px`,
                    height: `${planet.size * 0.2}px`,
                    animationDelay: `${moonIndex * 1.5}s`,
                    animationDuration: `${5 + moonIndex}s`
                  }}
                />
              ))}
            </div>
          </div>
        ))}

        {asteroids.map(asteroid => (
          <div
            key={`asteroid-${asteroid.id}`}
            className="asteroid"
            style={{
              left: `${asteroid.x}%`,
              top: `${asteroid.y}%`,
              width: `${asteroid.size}px`,
              height: `${asteroid.size * 0.8}px`,
              opacity: asteroid.opacity,
              animationDuration: `${asteroid.driftSpeed}s`,
              animationDelay: `${Math.random() * 10}s`
            }}
          />
        ))}

        {shootingStars.map(shootingStar => (
          <div
            key={`shooting-${shootingStar.id}`}
            className="shooting-star"
            style={{
              animationDelay: `${shootingStar.delay}s`,
              animationDuration: `${shootingStar.duration}s`,
              background: `linear-gradient(-45deg, transparent, ${shootingStar.color}, transparent)`
            }}
          />
        ))}

        <div className="cosmic-particles">
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={`particle-${i}`}
              className="cosmic-particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 12}s`,
                animationDuration: `${8 + Math.random() * 8}s`
              }}
            />
          ))}
        </div>

        <div className="distant-sun" />
        <div 
          className="black-hole"
          style={{
            bottom: '20%',
            left: '15%'
          }}
        />

        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={`comet-${i}`}
            className="comet"
            style={{
              animationDelay: `${i * 12 + 5}s`,
              top: `${20 + Math.random() * 60}%`
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default StarField;