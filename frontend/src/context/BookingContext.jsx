import React, { createContext, useState } from 'react';

export const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [selectedCity, setSelectedCity] = useState(() => {
    return localStorage.getItem('selectedCity') || '1'; // Default city ID (New York)
  });
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedShow, setSelectedShow] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]); // Array of seat objects { SeatID, SeatNumber, Price }

  const setCity = (cityId) => {
    setSelectedCity(cityId);
    localStorage.setItem('selectedCity', cityId);
  };

  const clearBooking = () => {
    setSelectedMovie(null);
    setSelectedShow(null);
    setSelectedSeats([]);
  };

  const calculateTotalAmount = () => {
    return selectedSeats.reduce((sum, seat) => sum + (parseFloat(seat.Price) || 0), 0);
  };

  return (
    <BookingContext.Provider
      value={{
        selectedCity,
        setCity,
        selectedMovie,
        setSelectedMovie,
        selectedShow,
        setSelectedShow,
        selectedSeats,
        setSelectedSeats,
        clearBooking,
        calculateTotalAmount
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};
