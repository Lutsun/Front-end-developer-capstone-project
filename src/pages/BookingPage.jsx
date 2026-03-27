import React, { useReducer, useEffect } from 'react';
import BookingForm from '../components/BookingForm';
import { initializeTimes, updateTimes } from '../hooks/useReducer';
import { submitAPI } from '../utils/api';

const BookingPage = () => {
  const [availableTimes, dispatch] = useReducer(updateTimes, []);

  useEffect(() => {
    const initialize = async () => {
      const times = await initializeTimes();
      dispatch({ type: 'UPDATE_TIMES', payload: times });
    };
    initialize();
  }, []);

  const submitForm = async (formData) => {
    const success = await submitAPI(formData);
    if (success) {
      window.location.href = '/confirmed';
    }
  };

  return (
    <div className="booking-page">
      <h1>Reserve a Table</h1>
      <BookingForm
        availableTimes={availableTimes}
        dispatch={dispatch}
        submitForm={submitForm}
      />
    </div>
  );
};

export default BookingPage;