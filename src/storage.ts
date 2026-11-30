import { AppState } from './types';

const STORAGE_KEY = 'lap-timer-data';

const DEFAULT_STATE: AppState = {
  drivers: [],
  vehicles: [],
  tracks: [],
  sessions: [],
};

export const loadState = (): AppState => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return DEFAULT_STATE;
    const parsed = JSON.parse(data);
    // Valida struttura minima
    if (
      Array.isArray(parsed.drivers) &&
      Array.isArray(parsed.vehicles) &&
      Array.isArray(parsed.tracks) &&
      Array.isArray(parsed.sessions)
    ) {
      return parsed as AppState;
    }
    console.error('Invalid storage structure, resetting');
    return DEFAULT_STATE;
  } catch (e) {
    console.error('Error loading from localStorage:', e);
    // Se dati corrotti, resetta
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    return DEFAULT_STATE;
  }
};

export const saveState = (state: AppState): void => {
  try {
    const json = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, json);
  } catch (e) {
    console.error('Error saving to localStorage:', e);
    // Se quota superata, avvisa l'utente
    alert('Spazio di archiviazione pieno. Cancella alcune sessioni.');
  }
};