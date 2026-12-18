const KEYS = ["recent", "liked"];

export const loadState = () => {
  const preloadedState = {};
  KEYS.forEach((key) => {
    try {
      const saved = localStorage.getItem(key);
      if (saved !== null) {
        preloadedState[key] = JSON.parse(saved);
      }
    } catch (error) {
      console.error(`Impossibile leggere "${key}" dal localStorage`, error);
    }
  });
  return preloadedState;
};

export const saveState = (state) => {
  KEYS.forEach((key) => {
    try {
      localStorage.setItem(key, JSON.stringify(state[key]));
    } catch (error) {
      console.error(`Impossibile salvare "${key}" nel localStorage`, error);
    }
  });
};