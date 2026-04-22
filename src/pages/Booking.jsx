import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { IndianRupee, CreditCard, Smartphone, Building, Ticket, CheckCircle2, Armchair, ShieldCheck } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import { coupons } from '../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import SeatSelector from '../components/SeatSelector';
import RazorpayModal from '../components/RazorpayModal';
import '../styles/Booking.css';

const Booking = () => {
  const { selectedItem, searchType } = useBooking();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [passengers, setPassengers] = useState([{ name: '', age: '', gender: 'Male' }]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [step, setStep] = useState(1); // 1: Seat Selection, 2: Details, 3: Payment, 4: Success
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isRazorpayOpen, setIsRazorpayOpen] = useState(false);

  useEffect(() => {
    if (!selectedItem) {
      navigate('/');
    }
  }, [selectedItem, navigate]);

  if (!selectedItem) return null;

  const basePrice = searchType === 'train' ? selectedItem.prices['3A'] : selectedItem.price;
  const passengerCount = searchType === 'bus' ? Math.max(selectedSeats.length, 1) : passengers.length;
  const totalPrice = (basePrice * passengerCount) - discount;

  const handleAddPassenger = () => setPassengers([...passengers, { name: '', age: '', gender: 'Male' }]);
  
  const handleApplyCoupon = () => {
    const coupon = coupons.find(c => c.code === couponCode.toUpperCase());
    if (coupon) {
      const amt = coupon.type === 'percent' ? Math.min((basePrice * passengerCount * coupon.discount) / 100, coupon.max) : coupon.discount;
      setDiscount(amt);
      alert('Coupon applied successfully!');
    } else {
      alert('Invalid coupon code');
    }
  };

  const handleBooking = () => {
    const booking = {
      id: 'TRV' + Math.floor(Math.random() * 1000000),
      item: selectedItem,
      passengers: searchType === 'bus' ? selectedSeats.map(s => ({ name: `Seat ${s}`, age: '-', gender: '-' })) : passengers,
      amount: totalPrice,
      date: new Date().toLocaleDateString(),
      seats: selectedSeats
    };
    const bookings = JSON.parse(localStorage.getItem('myBookings') || '[]');
    localStorage.setItem('myBookings', JSON.stringify([booking, ...bookings]));
    setStep(4);
    setIsRazorpayOpen(false);
  };

  return (
    <div className="booking-page container">
      <RazorpayModal 
        isOpen={isRazorpayOpen} 
        onClose={() => setIsRazorpayOpen(false)}
        amount={totalPrice}
        onPaymentSuccess={handleBooking}
      />
      <div className="booking-steps">
        <div className={`step ${step >= 1 ? 'active' : ''}`}>{searchType === 'bus' ? '1. Select Seats' : '1. Coach/Class'}</div>
        <div className={`step ${step >= 2 ? 'active' : ''}`}>2. Passenger Details</div>
        <div className={`step ${step >= 3 ? 'active' : ''}`}>3. Payment</div>
        <div className={`step ${step >= 4 ? 'active' : ''}`}>4. Confirmation</div>
      </div>

      <div className="booking-grid">
        <div className="booking-main">
          {step === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="selection-section">
              <h3>{searchType === 'bus' ? 'Choose Your Seats' : 'Select Coach Class'}</h3>
              {searchType === 'bus' ? (
                <SeatSelector 
                  type="bus" 
                  selectedSeats={selectedSeats} 
                  onSelect={setSelectedSeats} 
                />
              ) : (
                <div className="train-classes-selection">
                  {selectedItem.classes.map(cls => (
                    <div 
                      key={cls} 
                      className={`class-card glass ${selectedItem.availability[cls] > 0 ? '' : 'disabled'}`}
                      onClick={() => selectedItem.availability[cls] > 0 && setStep(2)}
                    >
                      <div className="cls-info">
                        <strong>{cls}</strong>
                        <span>{selectedItem.availability[cls] > 0 ? `AVL ${selectedItem.availability[cls]}` : 'Waiting List'}</span>
                      </div>
                      <div className="cls-price">
                        <IndianRupee size={14} /> {selectedItem.prices[cls]}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {searchType === 'bus' && (
                <button 
                  className="continue-btn" 
                  disabled={selectedSeats.length === 0}
                  onClick={() => setStep(2)}
                >
                  Confirm Seats & Continue
                </button>
              )}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="details-section">
              <h3>Passenger Details</h3>
              {searchType === 'bus' ? (
                <div className="selected-seats-info glass">
                  <Armchair size={20} />
                  <span>You have selected seats: <strong>{selectedSeats.join(', ')}</strong></span>
                </div>
              ) : null}
              {passengers.map((p, i) => (
                <div key={i} className="passenger-form glass">
                  <div className="input-row">
                    <div className="input-field">
                      <label>Full Name</label>
                      <input type="text" placeholder="As per ID proof" value={p.name} onChange={(e) => {
                        const newP = [...passengers];
                        newP[i].name = e.target.value;
                        setPassengers(newP);
                      }} />
                    </div>
                    <div className="input-field small">
                      <label>Age</label>
                      <input type="number" placeholder="Age" value={p.age} onChange={(e) => {
                        const newP = [...passengers];
                        newP[i].age = e.target.value;
                        setPassengers(newP);
                      }} />
                    </div>
                    <div className="input-field medium">
                      <label>Gender</label>
                      <select value={p.gender} onChange={(e) => {
                        const newP = [...passengers];
                        newP[i].gender = e.target.value;
                        setPassengers(newP);
                      }}>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
              {searchType === 'train' && (
                <button className="add-btn" onClick={handleAddPassenger}>+ Add Passenger</button>
              )}
              <button className="continue-btn" onClick={() => setStep(3)}>Continue to Payment</button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="payment-section">
              <h3>Select Payment Method</h3>
              <div className="payment-options">
                <div className={`pay-opt ${paymentMethod === 'razorpay' ? 'selected' : ''}`} onClick={() => setPaymentMethod('razorpay')}>
                  <ShieldCheck color="#3399ff" />
                  <div className="opt-text">
                    <strong>Razorpay Checkout</strong>
                    <span>Fast, Secure & Support for all Indian methods</span>
                  </div>
                </div>
                <div className={`pay-opt ${paymentMethod === 'upi' ? 'selected' : ''}`} onClick={() => setPaymentMethod('upi')}>
                  <Smartphone />
                  <div className="opt-text">
                    <strong>UPI (GPay, PhonePe, Paytm)</strong>
                    <span>Pay instantly using any UPI app</span>
                  </div>
                </div>
              </div>

              <div className="payment-action-box glass">
                <button className="pay-btn" onClick={() => paymentMethod === 'razorpay' ? setIsRazorpayOpen(true) : handleBooking()}>
                  {paymentMethod === 'razorpay' ? 'Open Razorpay' : `Pay ₹${totalPrice}`}
                </button>
                <p className="secure-text">🔒 Your transaction is 100% secure</p>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="success-section">
              <CheckCircle2 size={80} color="#48bb78" />
              <h2>Booking Successful!</h2>
              <p>Your ticket has been confirmed. A copy has been sent to your email.</p>
              <div className="ticket-summary glass">
                <div className="ticket-header">
                  <span>{searchType === 'train' ? selectedItem.name : selectedItem.operator}</span>
                  <span className="pnr">PNR: {Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
                <div className="ticket-body">
                  <div className="row">
                    <div><strong>From:</strong> {selectedItem.from}</div>
                    <div><strong>To:</strong> {selectedItem.to}</div>
                  </div>
                  <div className="row">
                    <div><strong>Date:</strong> {new Date().toLocaleDateString()}</div>
                    <div><strong>Status:</strong> Confirmed (CNF)</div>
                  </div>
                  {searchType === 'bus' && (
                    <div className="row">
                      <div><strong>Seats:</strong> {selectedSeats.join(', ')}</div>
                    </div>
                  )}
                </div>
              </div>
              <button className="home-btn" onClick={() => navigate('/my-bookings')}>View My Bookings</button>
            </motion.div>
          )}
        </div>

        <div className="booking-summary">
          <div className="summary-card glass">
            <h4>Fare Summary</h4>
            <div className="summary-row">
              <span>Base Fare ({passengerCount} x <IndianRupee size={12} />{basePrice})</span>
              <span><IndianRupee size={14} />{basePrice * passengerCount}</span>
            </div>
            {discount > 0 && (
              <div className="summary-row discount">
                <span>Discount</span>
                <span>-<IndianRupee size={14} />{discount}</span>
              </div>
            )}
            <div className="summary-row total">
              <span>Total Amount</span>
              <span><IndianRupee size={16} />{totalPrice}</span>
            </div>

            <div className="coupon-section">
              <div className="coupon-input">
                <Ticket size={18} />
                <input 
                  type="text" 
                  placeholder="COUPON CODE" 
                  value={couponCode} 
                  onChange={(e) => setCouponCode(e.target.value)}
                />
                <button onClick={handleApplyCoupon}>Apply</button>
              </div>
              <p className="coupon-hint">Try "FIRST50" for 50% off</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
