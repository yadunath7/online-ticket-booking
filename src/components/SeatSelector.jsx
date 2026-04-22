import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Armchair } from 'lucide-react';
import '../styles/SeatSelector.css';

const SeatSelector = ({ onSelect, selectedSeats, type }) => {
  const rows = type === 'bus' ? 10 : 15;
  const seatsPerRow = type === 'bus' ? 4 : 6;
  
  const toggleSeat = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      onSelect(selectedSeats.filter(id => id !== seatId));
    } else {
      onSelect([...selectedSeats, seatId]);
    }
  };

  const renderBusLayout = () => {
    const layout = [];
    for (let i = 0; i < rows; i++) {
      const row = [];
      for (let j = 0; j < seatsPerRow; j++) {
        const seatId = `${String.fromCharCode(65 + i)}${j + 1}`;
        const isSelected = selectedSeats.includes(seatId);
        const isOccupied = Math.random() < 0.2; // Randomly occupy some seats

        row.push(
          <button
            key={seatId}
            className={`seat ${isSelected ? 'selected' : ''} ${isOccupied ? 'occupied' : ''}`}
            disabled={isOccupied}
            onClick={() => toggleSeat(seatId)}
            title={seatId}
          >
            <Armchair size={16} />
          </button>
        );
        if (j === 1 && type === 'bus') {
          row.push(<div key={`aisle-${i}`} className="aisle" />);
        }
      }
      layout.push(<div key={`row-${i}`} className="seat-row">{row}</div>);
    }
    return layout;
  };

  return (
    <div className="seat-selector-container glass">
      <div className="screen-info">
        <div className="front-indicator">FRONT</div>
      </div>
      <div className="layout-wrapper">
        {renderBusLayout()}
      </div>
      <div className="legend">
        <div className="legend-item"><div className="seat-sample available" /><Armchair size={14}/><span>Available</span></div>
        <div className="legend-item"><div className="seat-sample selected" /><Armchair size={14}/><span>Selected</span></div>
        <div className="legend-item"><div className="seat-sample occupied" /><Armchair size={14}/><span>Occupied</span></div>
      </div>
    </div>
  );
};

export default SeatSelector;
