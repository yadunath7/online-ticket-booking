import React, { createContext, useContext, useState } from 'react';

const BookingContext = createContext();

export const useBooking = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
  const [searchType, setSearchType] = useState('train'); // 'train' or 'bus'
  const [searchResults, setSearchResults] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null); // Selected train/bus
  const [searchParams, setSearchParams] = useState({
    from: '',
    to: '',
    date: new Date().toISOString().split('T')[0]
  });

  const switchType = (type) => {
    setSearchType(type);
    setSearchResults([]);
    setSelectedItem(null);
    // Update document theme attribute for CSS
    document.documentElement.setAttribute('data-theme', type);
  };

  const updateSearchParams = (params) => {
    setSearchParams(prev => ({ ...prev, ...params }));
  };

  return (
    <BookingContext.Provider value={{
      searchType,
      switchType,
      searchResults,
      setSearchResults,
      selectedItem,
      setSelectedItem,
      searchParams,
      updateSearchParams
    }}>
      {children}
    </BookingContext.Provider>
  );
};
