export interface Driver {
  id: string;
  name: string;
  team?: string;
  vehicle?: string;
  photoUrl?: string;
}

export interface Vehicle {
  id: string;
  name: string;
  specifications?: string;
  photoUrl?: string;
}

export interface Track {
  id: string;
  name: string;
  lengthKm?: number;
}

export interface Lap {
  id: string;
  sessionNumber: number;
  lapNumber: number;
  timeMs: number;
  bestLap: boolean;
  timestamp: string;
  notes?: string;
}

export interface Session {
  id: string;
  driverId: string;
  driverName: string;
  vehicleId: string;
  vehicleName: string;
  trackId: string;
  trackName: string;
  date: string;
  laps: Lap[];
  createdAt: string;
}

export interface AppState {
  drivers: Driver[];
  vehicles: Vehicle[];
  tracks: Track[];
  sessions: Session[];
}