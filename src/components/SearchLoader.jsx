import React from 'react';
import { motion } from 'framer-motion';
import { Train, Bus, Cloud } from 'lucide-react';
import '../styles/SearchLoader.css';

const SearchLoader = ({ type }) => {
  return (
    <div className="search-loader-overlay">
      <div className="parallax-bg">
        <motion.div 
          className="cloud c1"
          animate={{ x: [-100, 1500] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        ><Cloud size={40} /></motion.div>
        <motion.div 
          className="cloud c2"
          animate={{ x: [1500, -100] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        ><Cloud size={30} /></motion.div>
      </div>

      <motion.div 
        className="loader-content-3d"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="scene-3d">
          <div className="track-3d">
            <motion.div 
              className={`vehicle-3d ${type}`}
              animate={{ 
                x: [-300, 1000],
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {type === 'train' ? (
                <>
                  <div className="train-engine"><Train size={60} /></div>
                  <div className="carriage"><div className="window-row" /></div>
                  <div className="carriage"><div className="window-row" /></div>
                  <div className="carriage last"><div className="window-row" /></div>
                </>
              ) : (
                <div className="bus-3d-body">
                  <Bus size={60} />
                  <div className="wheel-front" />
                  <div className="wheel-back" />
                </div>
              )}
            </motion.div>
          </div>
          <div className="ground-3d" />
        </div>

        <div className="loader-text">
          <motion.h3
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            Searching for the best {type === 'bus' ? 'buses' : 'trains'}...
          </motion.h3>
          <div className="progress-bar">
            <motion.div 
              className="progress-fill"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.5 }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SearchLoader;
