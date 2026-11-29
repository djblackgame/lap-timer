import { useState, useEffect } from 'react';
import { AppState, Session, Driver, Vehicle, Track } from './types';
import { loadState, saveState } from './storage';
import SessionForm from './components/SessionForm';
import Stats from './components/Stats';
import ExportCSV from './components/ExportCSV';
import './App.css';

function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [showForm, setShowForm] = useState(false);
  const [filterTrack, setFilterTrack] = useState('');

  useEffect(() => {
    saveState(state);
  }, [state]);

  const addSession = (session: Session) => {
    setState(prev => ({
      ...prev,
      sessions: [...prev.sessions, session]
    }));
  };

  const addDriver = (name: string, team?: string) => {
    const newDriver: Driver = {
      id: crypto.randomUUID(),
      name,
      team
    };
    setState(prev => ({
      ...prev,
      drivers: [...prev.drivers, newDriver]
    }));
  };

  const addVehicle = (name: string, type: 'motorcycle' | 'car') => {
    const newVehicle: Vehicle = { id: crypto.randomUUID(), name, type };
    setState(prev => ({
      ...prev,
      vehicles: [...prev.vehicles, newVehicle]
    }));
  };

  const addTrack = (name: string) => {
    const newTrack: Track = { id: crypto.randomUUID(), name };
    setState(prev => ({
      ...prev,
      tracks: [...prev.tracks, newTrack]
    }));
  };

  const filteredSessions = filterTrack
    ? state.sessions.filter(s => s.trackId === filterTrack)
    : state.sessions;

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif' }}>
      <header>
        <h1>🏍️ Lap Timer</h1>
        <p>Tracciamento tempi giri per piloti e motocicli</p>
      </header>

      <main>
        <section className="fade-in">
          <h3>📊 Statistiche</h3>
          {state.sessions.length > 0 ? (
            <Stats sessions={filteredSessions} />
          ) : (
            <div className="empty-state">
              <p>Ancora nessuna sessione registrata</p>
            </div>
          )}
        </section>

        <section className="fade-in">
          <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
            <button onClick={() => setShowForm(true)} className="btn-row">
              ➕ Nuova Sessione
            </button>
            <button onClick={() => {
              const name = prompt('Nome pilota:');
              if (name) addDriver(name);
            }} className="secondary">
              ➕ Pilota
            </button>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
            <button onClick={() => {
              const name = prompt('Nome veicolo:');
              if (name) addVehicle(name, 'motorcycle');
            }} className="secondary">
              ➕ Veicolo
            </button>
            <button onClick={() => {
              const name = prompt('Nome pista:');
              if (name) addTrack(name);
            }} className="secondary">
              ➕ Pista
            </button>
          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <select onChange={e => setFilterTrack(e.target.value)}>
              <option value="">Tutte le piste</option>
              {state.tracks.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>

            {state.sessions.length > 0 && (
              <ExportCSV sessions={filteredSessions} />
            )}
          </div>
        </section>

        {showForm && (
          <div className="modal-overlay">
            <div className="modal-content">
              <SessionForm
                state={state}
                addSession={addSession}
                onCancel={() => setShowForm(false)}
              />
            </div>
          </div>
        )}

        {state.sessions.length > 0 && (
          <section className="fade-in">
            <h3>📋 Sessioni ({filteredSessions.length})</h3>
            {filteredSessions.length === 0 ? (
              <p>Nessuna sessione per questa pista</p>
            ) : (
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Pilota</th>
                      <th>Veicolo</th>
                      <th>Pista</th>
                      <th>Data</th>
                      <th># Giri</th>
                      <th>Best</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSessions.map(session => {
                      const bestLap = session.laps.reduce((prev, curr) =>
                        curr.timeMs < prev.timeMs ? curr : prev
                      );
                      return (
                        <tr key={session.id}>
                          <td>{session.driverName}</td>
                          <td>{session.vehicleName}</td>
                          <td>{session.trackName}</td>
                          <td>{session.date}</td>
                          <td>{session.laps.length}</td>
                          <td>
                            {(bestLap.timeMs / 60000).toFixed(3)} min
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;