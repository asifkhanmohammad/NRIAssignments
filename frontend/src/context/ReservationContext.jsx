import React, { createContext, useContext, useState } from 'react';

const ReservationContext = createContext();

export const ReservationProvider = ({ children }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTable, setSelectedTable] = useState(null);
  const [bookingDetails, setBookingDetails] = useState({
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    guests: 2,
    special_request: ''
  });

  const openReservationModal = (table = null) => {
    setSelectedTable(table);
    setIsModalOpen(true);
  };

  const closeReservationModal = () => {
    setIsModalOpen(false);
    setSelectedTable(null);
  };

  return (
    <ReservationContext.Provider
      value={{
        isModalOpen,
        selectedTable,
        bookingDetails,
        setBookingDetails,
        openReservationModal,
        closeReservationModal
      }}
    >
      {children}
    </ReservationContext.Provider>
  );
};

export const useReservation = () => useContext(ReservationContext);
