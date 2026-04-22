import React, { useState, useEffect, useRef } from 'react';
import { Send, User, Bot, HelpCircle, Phone, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/Support.css';

const Support = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your TravelGo AI assistant. How can I help you today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), text: input, sender: 'user' };
    setMessages([...messages, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let botResponse = "That's a great question! Let me check that for you.";
      if (input.toLowerCase().includes('train')) botResponse = "You can search for trains by switching to the 'Trains' tab on the home page. We support all major Indian railways!";
      if (input.toLowerCase().includes('bus')) botResponse = "Our bus booking service covers over 20,000 routes across India with premium operators like Zingbus and IntrCity.";
      if (input.toLowerCase().includes('refund')) botResponse = "Refunds are processed within 5-7 working days. You can track your refund status in 'My Bookings'.";
      if (input.toLowerCase().includes('payment')) botResponse = "We support UPI, Credit/Debit cards, and Net Banking. Our payment gateway is secured with bank-grade encryption.";

      setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse, sender: 'bot' }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="support-page container">
      <div className="support-grid">
        <div className="support-info">
          <h1>Customer Support</h1>
          <p>Get instant help from our AI or contact our human experts.</p>
          
          <div className="contact-methods">
            <div className="method-card">
              <Phone size={24} />
              <h4>Call Us</h4>
              <p>1800-123-4567</p>
            </div>
            <div className="method-card">
              <Mail size={24} />
              <h4>Email</h4>
              <p>support@travelgo.in</p>
            </div>
          </div>

          <div className="faq-section">
            <h3>Quick FAQs</h3>
            <ul>
              <li>How to cancel a ticket?</li>
              <li>What is PNR?</li>
              <li>Can I change my journey date?</li>
            </ul>
          </div>
        </div>

        <div className="chat-container glass">
          <div className="chat-header">
            <Bot size={24} />
            <div className="bot-info">
              <h4>TravelGo AI</h4>
              <span>Always Online</span>
            </div>
          </div>

          <div className="chat-messages">
            <AnimatePresence>
              {messages.map(msg => (
                <motion.div 
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`message-wrapper ${msg.sender}`}
                >
                  <div className="message-bubble">
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {isTyping && (
              <div className="message-wrapper bot">
                <div className="message-bubble typing">
                  <span>.</span><span>.</span><span>.</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="chat-input" onSubmit={handleSend}>
            <input 
              type="text" 
              placeholder="Type your message..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit">
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Support;
