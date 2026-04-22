import React from 'react';
import { Mail, Phone, Globe, MessageSquare, Share2 } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h3>TravelGo</h3>
          <p>Your ultimate companion for seamless train and bus bookings across India.</p>
          <div className="social-links">
            <a href="#"><Globe size={20} /></a>
            <a href="#"><MessageSquare size={20} /></a>
            <a href="#"><Share2 size={20} /></a>
          </div>
        </div>
        
        <div className="footer-links">
          <h4>Services</h4>
          <ul>
            <li><a href="#">Train Booking</a></li>
            <li><a href="#">Bus Booking</a></li>
            <li><a href="#">PNR Status</a></li>
            <li><a href="#">Live Train Status</a></li>
          </ul>
        </div>
        
        <div className="footer-links">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>
        
        <div className="footer-contact">
          <h4>Support</h4>
          <p><Mail size={16} /> support@travelgo.in</p>
          <p><Phone size={16} /> +91 1800 123 4567</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 TravelGo India. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
