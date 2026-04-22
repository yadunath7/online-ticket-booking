import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, IndianRupee, Star, ShieldCheck, Filter } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { trains, buses } from '../data/mockData';
import { motion } from 'framer-motion';
import '../styles/SearchResults.css';

const SearchResults = () => {
  const { searchType, searchParams, setSelectedItem } = useBooking();
  const navigate = useNavigate();
  const [results, setResults] = useState([]);

  useEffect(() => {
    // Filter results based on search params
    const allData = searchType === 'train' ? trains : buses;
    // Simulate a slight delay for realism
    setTimeout(() => {
      setResults(allData);
    }, 500);
  }, [searchType]);

  const handleSelect = (item) => {
    setSelectedItem(item);
    navigate('/booking');
  };

  return (
    <div className="search-results-page container">
      <div className="results-header">
        <div className="route-info">
          <h2>{searchParams.from} to {searchParams.to}</h2>
          <p>{searchType === 'train' ? 'Trains' : 'Buses'} on {searchParams.date}</p>
        </div>
        <button className="filter-btn">
          <Filter size={18} />
          <span>Filters</span>
        </button>
      </div>

      <div className="results-grid">
        <div className="sidebar">
          {/* Filters would go here */}
          <div className="filter-card glass">
            <h3>Refine Search</h3>
            <div className="filter-group">
              <label>Time Slots</label>
              <div className="check-group">
                <input type="checkbox" id="morning" /> <label htmlFor="morning">Morning (6am - 12pm)</label>
              </div>
              <div className="check-group">
                <input type="checkbox" id="afternoon" /> <label htmlFor="afternoon">Afternoon (12pm - 6pm)</label>
              </div>
            </div>
          </div>
        </div>

        <div className="results-list">
          {results.length > 0 ? (
            results.map((item, index) => (
              <motion.div 
                key={item.id}
                className="result-card"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {searchType === 'train' ? (
                  <TrainCard train={item} onSelect={() => handleSelect(item)} />
                ) : (
                  <BusCard bus={item} onSelect={() => handleSelect(item)} />
                )}
              </motion.div>
            ))
          ) : (
            <div className="loading-state">Finding the best options for you...</div>
          )}
        </div>
      </div>
    </div>
  );
};

const TrainCard = ({ train, onSelect }) => (
  <div className="card-content">
    <div className="train-info">
      <div className="train-name">
        <h4>{train.name}</h4>
        <span>#{train.number}</span>
      </div>
      <div className="schedule">
        <div className="time-box">
          <span className="time">{train.departure}</span>
          <span className="city">{train.from}</span>
        </div>
        <div className="duration-line">
          <span>{train.duration}</span>
          <div className="line"></div>
        </div>
        <div className="time-box">
          <span className="time">{train.arrival}</span>
          <span className="city">{train.to}</span>
        </div>
      </div>
    </div>
    <div className="classes">
      {train.classes.map(cls => (
        <div key={cls} className={`class-box ${train.availability[cls] > 0 ? 'available' : 'booked'}`}>
          <span className="cls-name">{cls}</span>
          <span className="cls-price"><IndianRupee size={12} /> {train.prices[cls]}</span>
          <span className="cls-status">{train.availability[cls] > 0 ? `AVL ${train.availability[cls]}` : 'NOT AVAILABLE'}</span>
        </div>
      ))}
    </div>
    <div className="card-footer">
      <div className="badges">
        <span className="badge"><ShieldCheck size={14} /> Travel Insurance</span>
        <span className="badge">Pantry Car</span>
      </div>
      <button className="book-btn" onClick={onSelect}>Book Now</button>
    </div>
  </div>
);

const BusCard = ({ bus, onSelect }) => (
  <div className="card-content">
    <div className="bus-main">
      <div className="operator-info">
        <h4>{bus.operator}</h4>
        <p>{bus.type}</p>
        <div className="rating">
          <Star size={14} fill="currentColor" />
          <span>{bus.rating}</span>
        </div>
      </div>
      <div className="schedule">
        <div className="time-box">
          <span className="time">{bus.departure}</span>
          <span className="city">{bus.from}</span>
        </div>
        <div className="duration-line">
          <span>{bus.duration}</span>
          <div className="line"></div>
        </div>
        <div className="time-box">
          <span className="time">{bus.arrival}</span>
          <span className="city">{bus.to}</span>
        </div>
      </div>
      <div className="price-info">
        <span className="price"><IndianRupee size={16} /> {bus.price}</span>
        <span className="seats">{bus.seatsAvailable} Seats left</span>
        <button className="book-btn" onClick={onSelect}>Select Seats</button>
      </div>
    </div>
  </div>
);

export default SearchResults;
