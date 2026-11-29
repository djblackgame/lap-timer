import { useState, useEffect, useRef } from 'react';
import { Session, Driver, Vehicle, Track, Lap } from '../types';

interface SessionFormProps {
  state: {
    drivers: Driver[];
    vehicles: Vehicle[];
    tracks: Track[];
  };
  addSession: (session: Session) => void;
  onCancel: () => void;
}

export default function SessionForm({ state, addSession, onCancel }: SessionFormProps) {
  const [driverId, setDriverId] = useState('');
  const [vehicleId, setVehicleId] = useState('');
  const [trackId, setTrackId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [timeMs, setTimeMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [laps, setLaps] = useState<Lap[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const selectedDriver = state.drivers.find(d => d.id === driverId);
  const selectedVehicle = state.vehicles.find(v => v.id === vehicleId);
  const selectedTrack = state.tracks.find(t => t.id === trackId);

  const formatTime = (ms: number): string => {
    const mins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    const centis = Math.floor((ms % 10000) / 10);
    return `${mins}:${secs.toString().padStart(2, '0')}.${centis.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeMs(prev => prev + 10);
      }, 10);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning]);

  const handleStartStopTimer = () => {
    if (isRunning) {
      setIsRunning(false);
    } else {
      setIsRunning(true);
    }
  };

  const handleAddLap = () => {
    if (!isRecording) return;

    const newLap: Lap = {
      id: crypto.randomUUID(),
      sessionNumber: 1,
      lapNumber: laps.length + 1,
      timeMs,
      bestLap: false,
      timestamp: new Date().toISOString(),
    };

    setLaps(prev => {
      const newLaps = [...prev, newLap];
      const minTime = Math.min(...newLaps.map(l => l.timeMs));
      return newLaps.map(l => ({ ...l, bestLap: l.timeMs === minTime }));
    });
    setTimeMs(0);
  };

  const handleStartSession = () => {
    if (!driverId || !vehicleId || !trackId) return;
    setIsRecording(true);
  };

  const handleSaveSession = () => {
    if (!driverId || !vehicleId || !trackId || laps.length === 0) return;

    const session: Session = {
      id: crypto.randomUUID(),
      driverId,
      driverName: selectedDriver?.name || '',
      vehicleId,
      vehicleName: selectedVehicle?.name || '',
      trackId,
      trackName: selectedTrack?.name || '',
      date,
      laps,
      createdAt: new Date().toISOString(),
    };

    addSession(session);
    onCancel();
  };

  if (!isRecording) {
    return (
      <div style={{ padding: '20px' }}>
        <h2 style={{ margin: '0 0 20px', fontSize: '1.5rem' }}>➕ Nuova Sessione</h2>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
            Pilota
            <select
              value={driverId}
              onChange={e => setDriverId(e.target.value)}
              style={{ width: '100%', marginTop: '8px' }}
            >
              <option value="">Seleziona pilota...</option>
              {state.drivers.map(d => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </label>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
            Veicolo
            <select
              value={vehicleId}
              onChange={e => setVehicleId(e.target.value)}
              style={{ width: '100%', marginTop: '8px' }}
            >
              <option value="">Seleziona veicolo...</option>
              {state.vehicles.map(v => (
                <option key={v.id} value={v.id}>{v.name}</option>
              ))}
            </select>
          </label>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
            Pista
            <select
              value={trackId}
              onChange={e => setTrackId(e.target.value)}
              style={{ width: '100%', marginTop: '8px' }}
            >
              <option value="">Seleziona pista...</option>
              {state.tracks.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </label>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
            Data
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              style={{ width: '100%', marginTop: '8px' }}
            />
          </label>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={handleStartSession} disabled={!driverId || !vehicleId || !trackId} style={{ flex: 1 }}>
            🏁 Inizia Sessione
          </button>
          <button onClick={onCancel} className="secondary" style={{ flex: 1 }}>
            Annulla
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <div className="session-info">
        <p><strong>Pilota:</strong> {selectedDriver?.name}</p>
        <p><strong>Veicolo:</strong> {selectedVehicle?.name}</p>
        <p><strong>Pista:</strong> {selectedTrack?.name}</p>
        <p><strong>Data:</strong> {date}</p>
      </div>

      <div className="timer-display">
        {formatTime(timeMs)}
      </div>

      <div className="timer-controls">
        <button onClick={handleStartStopTimer} style={{ background: isRunning ? '#ef4444' : '#667eea' }}>
          {isRunning ? '⏸ Stop' : '▶ Start'}
        </button>
        <button onClick={handleAddLap} disabled={!isRunning} style={{ background: isRunning ? '#10b981' : '#ccc' }}>
          ✚ Giri
        </button>
      </div>

      {laps.length > 0 && (
        <div>
          <h3 style={{ margin: '0 0 15px', fontSize: '1.2rem' }}>📋 Giri Registrati ({laps.length})</h3>

          <div className="lap-list">
            {laps.map((lap, index) => (
              <div key={lap.id} className="lap-item">
                <span className="lap-number">#{index + 1}</span>
                <span className="lap-time">{formatTime(lap.timeMs)}</span>
                {lap.bestLap && <span className="best-badge">Best</span>}
              </div>
            ))}
          </div>

          <div style={{ marginTop: '20px' }}>
            <button onClick={handleSaveSession} style={{ width: '100%' }}>💾 Salva Sessione</button>
          </div>
        </div>
      )}

      <button onClick={() => { setIsRecording(false); setLaps([]); }} className="secondary" style={{ marginTop: '10px', width: '100%' }}>
        Annulla
      </button>
    </div>
  );
}