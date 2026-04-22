import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, ArrowRightLeft } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { cities } from '../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import SearchLoader from '../components/SearchLoader';
import '../styles/Home.css';

import trainHero from '../assets/train-hero.png';
import busHero from '../assets/bus-hero.png';

const Home = () => {
  const { searchType, searchParams, updateSearchParams, setSearchResults } = useBooking();
  const navigate = useNavigate();
  const [isSwapping, setIsSwapping] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate a premium loading experience
    setTimeout(() => {
      setIsLoading(false);
      navigate('/search');
    }, 2500);
  };

  const swapCities = () => {
    setIsSwapping(true);
    const temp = searchParams.from;
    updateSearchParams({ from: searchParams.to, to: temp });
    setTimeout(() => setIsSwapping(false), 500);
  };

  return (
    <div className="home-page">
      {isLoading && <SearchLoader type={searchType} />}
      <AnimatePresence mode="wait">
        <motion.section 
          key={searchType}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="hero"
          style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${searchType === 'train' ? trainHero : busHero})` }}
        >
          <div className="container hero-content">
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {searchType === 'train' ? 'The Future of Railway Travel' : 'Travel in Comfort & Style'}
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {searchType === 'train' ? 'Book Vande Bharat & Rajdhani tickets in seconds' : 'Discover premium bus routes across India'}
            </motion.p>

            <motion.div 
              className="search-card glass"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <form onSubmit={handleSearch} className="search-form">
                <div className="input-group">
                  <label>FROM</label>
                  <div className="input-with-icon">
                    <MapPin size={18} />
                    <select 
                      value={searchParams.from} 
                      onChange={(e) => updateSearchParams({ from: e.target.value })}
                      required
                    >
                      <option value="">Select Origin</option>
                      {cities.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                <button type="button" className={`swap-btn ${isSwapping ? 'spinning' : ''}`} onClick={swapCities}>
                  <ArrowRightLeft size={18} />
                </button>

                <div className="input-group">
                  <label>TO</label>
                  <div className="input-with-icon">
                    <MapPin size={18} />
                    <select 
                      value={searchParams.to} 
                      onChange={(e) => updateSearchParams({ to: e.target.value })}
                      required
                    >
                      <option value="">Select Destination</option>
                      {cities.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                <div className="input-group">
                  <label>DATE</label>
                  <div className="input-with-icon">
                    <Calendar size={18} />
                    <input 
                      type="date" 
                      value={searchParams.date}
                      onChange={(e) => updateSearchParams({ date: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="search-submit">
                  <Search size={20} />
                  <span>Search {searchType === 'train' ? 'Trains' : 'Buses'}</span>
                </button>
              </form>
            </motion.div>
          </div>
        </motion.section>
      </AnimatePresence>

      <section className="features container">
        <div className="feature-card">
          <div className="icon-box">🛡️</div>
          <h3>Secure Payments</h3>
          <p>PCI-DSS compliant transactions for your peace of mind.</p>
        </div>
        <div className="feature-card">
          <div className="icon-box">⚡</div>
          <h3>Instant Booking</h3>
          <p>Get your e-tickets instantly on your mobile and email.</p>
        </div>
        <div className="feature-card">
          <div className="icon-box">🎧</div>
          <h3>24/7 Support</h3>
          <p>Dedicated customer support to help you anytime, anywhere.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
