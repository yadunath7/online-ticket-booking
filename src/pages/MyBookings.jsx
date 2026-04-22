import React, { useEffect, useState } from 'react';
import { IndianRupee, Download, MapPin, Calendar, Train, Bus } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import '../styles/MyBookings.css';

const MyBookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('myBookings') || '[]');
    setBookings(stored);
  }, []);

  if (!user) {
    return (
      <div className="my-bookings-page container empty-state">
        <h2>Please login to view your bookings</h2>
        <p>You need to be logged in to access your travel history.</p>
        <Link to="/login" className="login-btn-inline">Login Now</Link>
      </div>
    );
  }

  return (
    <div className="my-bookings-page container">
      <div className="page-header">
        <h1>My Bookings</h1>
        <p>You have {bookings.length} upcoming and past trips</p>
      </div>

      <div className="bookings-list">
        {bookings.length > 0 ? (
          bookings.map((b, i) => (
            <motion.div 
              key={b.id} 
              className="booking-ticket glass"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="ticket-main">
                <div className="trip-info">
                  <div className="icon-circle">
                    {b.item.name ? <Train /> : <Bus />}
                  </div>
                  <div className="trip-details">
                    <h3>{b.item.name || b.item.operator}</h3>
                    <div className="route">
                      <span>{b.item.from}</span>
                      <MapPin size={14} />
                      <span>{b.item.to}</span>
                    </div>
                  </div>
                </div>

                <div className="trip-meta">
                  <div className="meta-item">
                    <Calendar size={16} />
                    <span>{b.date}</span>
                  </div>
                  <div className="meta-item">
                    <strong>PNR: {b.id.split('TRV')[1]}</strong>
                  </div>
                </div>
              </div>

              <div className="ticket-side">
                <div className="amount">
                  <IndianRupee size={16} />
                  <span>{b.amount}</span>
                </div>
                <span className="status confirmed">Confirmed</span>
                <button className="download-btn">
                  <Download size={16} />
                  <span>E-Ticket</span>
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="empty-state">
            <p>No bookings found. Start your journey today!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
