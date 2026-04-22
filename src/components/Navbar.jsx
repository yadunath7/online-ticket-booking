import React from 'react';
import { Link } from 'react-router-dom';
import { Train, Bus, User, LogOut, Briefcase } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { searchType, switchType } = useBooking();

  return (
    <nav className="navbar glass">
      <div className="container nav-content">
        <Link to="/" className="logo">
          <span className="logo-accent">Travel</span>Go
        </Link>

        <div className="nav-links">
          <button 
            className={`nav-item ${searchType === 'train' ? 'active' : ''}`}
            onClick={() => switchType('train')}
          >
            <Train size={20} />
            <span>Trains</span>
          </button>
          <button 
            className={`nav-item ${searchType === 'bus' ? 'active' : ''}`}
            onClick={() => switchType('bus')}
          >
            <Bus size={20} />
            <span>Buses</span>
          </button>
          <Link to="/support" className={`nav-item ${window.location.pathname === '/support' ? 'active' : ''}`}>
            <span>Support</span>
          </Link>
        </div>

        <div className="nav-actions">
          {user ? (
            <div className="user-menu">
              <Link to="/profile" className="user-profile-link">
                <div className="avatar">{user.name[0]}</div>
                <span className="user-name">{user.name}</span>
              </Link>
              <Link to="/my-bookings" className="nav-btn secondary">
                <Briefcase size={18} />
                <span>My Bookings</span>
              </Link>
              <button onClick={logout} className="nav-btn logout">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="nav-btn primary">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
