import React from 'react';
import { User, Mail, Phone, MapPin, Shield, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import '../styles/Profile.css';

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="profile-page container empty-state">
        <h2>Please login to view your profile</h2>
      </div>
    );
  }

  return (
    <div className="profile-page container">
      <motion.div 
        className="profile-card glass"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="profile-header">
          <div className="profile-avatar large">
            {user.name[0]}
          </div>
          <div className="profile-info-main">
            <h1>{user.name}</h1>
            <p className="user-tag">Premium Member</p>
          </div>
        </div>

        <div className="profile-grid">
          <div className="info-section">
            <h3>Personal Information</h3>
            <div className="info-item">
              <User size={18} />
              <div>
                <label>Full Name</label>
                <span>{user.name}</span>
              </div>
            </div>
            <div className="info-item">
              <Mail size={18} />
              <div>
                <label>Email Address</label>
                <span>{user.email}</span>
              </div>
            </div>
            <div className="info-item">
              <Phone size={18} />
              <div>
                <label>Phone Number</label>
                <span>+91 98765 43210</span>
              </div>
            </div>
          </div>

          <div className="info-section">
            <h3>Security & Preferences</h3>
            <div className="info-item">
              <Shield size={18} />
              <div>
                <label>Account Status</label>
                <span className="status-badge">Verified</span>
              </div>
            </div>
            <div className="info-item">
              <Clock size={18} />
              <div>
                <label>Member Since</label>
                <span>April 2026</span>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-actions">
          <button className="edit-btn">Edit Profile</button>
          <button className="logout-btn-alt">Change Password</button>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
