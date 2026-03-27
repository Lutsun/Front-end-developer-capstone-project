// API simulée pour les disponibilités
export const fetchAPI = (date) => {
  // Simule une API call
  const availableTimes = ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(availableTimes);
    }, 500);
  });
};

export const submitAPI = (formData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, 500);
  });
};