import { AppState } from './types';

const STORAGE_KEY = 'lap-timer-data';

export const loadState = (): AppState => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data) as AppState;
    }
  } catch (e) {
    console.error('Error loading from localStorage:', e);
  }
  return {
    drivers: [],
    vehicles: [],
    tracks: [],
    sessions: [],
  };
};

export const saveState = (state: AppState): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Error saving to localStorage:', e);
  }
};