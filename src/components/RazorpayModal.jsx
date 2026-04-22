import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Smartphone, CreditCard, Building, Wallet, ShieldCheck, ChevronRight } from 'lucide-react';
import '../styles/RazorpayModal.css';

const RazorpayModal = ({ isOpen, onClose, onPaymentSuccess, amount }) => {
  const [step, setStep] = useState('methods'); // 'methods', 'paying'

  if (!isOpen) return null;

  const handlePay = () => {
    setStep('paying');
    setTimeout(() => {
      onPaymentSuccess();
    }, 2000);
  };

  return (
    <div className="razorpay-overlay">
      <motion.div 
        className="razorpay-modal"
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
      >
        <div className="razorpay-header">
          <div className="header-left">
            <div className="merchant-logo">T</div>
            <div className="merchant-info">
              <h4>TravelGo India</h4>
              <p>Order #{Math.floor(Math.random() * 100000)}</p>
            </div>
          </div>
          <button className="close-btn" onClick={onClose}><X size={20} /></button>
        </div>

        <div className="razorpay-amount">
          <span>Amount to Pay</span>
          <h3>₹{amount}</h3>
        </div>

        <div className="razorpay-body">
          {step === 'methods' ? (
            <div className="payment-methods">
              <p className="section-title">PREFERRED PAYMENT METHODS</p>
              <div className="method-item" onClick={handlePay}>
                <div className="method-icon upi-icon"><Smartphone size={18} /></div>
                <div className="method-text">
                  <strong>Google Pay / PhonePe / BHIM</strong>
                  <span>Pay using any UPI App</span>
                </div>
                <ChevronRight size={18} className="chevron" />
              </div>

              <p className="section-title">CARDS, NETBANKING & MORE</p>
              <div className="method-item" onClick={handlePay}>
                <div className="method-icon"><CreditCard size={18} /></div>
                <div className="method-text">
                  <strong>Card</strong>
                  <span>Visa, Mastercard, RuPay, Maestro</span>
                </div>
                <ChevronRight size={18} className="chevron" />
              </div>
              <div className="method-item" onClick={handlePay}>
                <div className="method-icon"><Building size={18} /></div>
                <div className="method-text">
                  <strong>Netbanking</strong>
                  <span>All Indian Banks</span>
                </div>
                <ChevronRight size={18} className="chevron" />
              </div>
              <div className="method-item" onClick={handlePay}>
                <div className="method-icon"><Wallet size={18} /></div>
                <div className="method-text">
                  <strong>Wallet</strong>
                  <span>Mobikwik, Freecharge & more</span>
                </div>
                <ChevronRight size={18} className="chevron" />
              </div>
            </div>
          ) : (
            <div className="processing-payment">
              <div className="loader" />
              <h4>Processing Payment</h4>
              <p>Please do not close this window or press back</p>
            </div>
          )}
        </div>

        <div className="razorpay-footer">
          <div className="trust-badges">
            <ShieldCheck size={14} />
            <span>Secured by Razorpay</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default RazorpayModal;
