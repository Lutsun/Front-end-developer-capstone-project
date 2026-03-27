export const initializeTimes = async () => {
  const today = new Date().toISOString().split('T')[0];
  const times = await fetchAPI(today);
  return times;
};

export const updateTimes = (state, action) => {
  switch (action.type) {
    case 'UPDATE_TIMES':
      return action.payload;
    default:
      return state;
  }
};