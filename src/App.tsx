import { useState, useEffect } from 'react';
import { AppState, Session, Driver, Vehicle, Track } from './types';
import { loadState, saveState } from './storage';
import SessionForm from './components/SessionForm';
import Stats from './components/Stats';
import ExportCSV from './components/ExportCSV';
import Tabs from './components/Tabs';
import Drivers from './components/Drivers';
import Vehicles from './components/Vehicles';
import Tracks from './components/Tracks';
import LapTable from './components/LapTable';
import Classification from './components/Classification';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

type TabId = 'sessions' | 'drivers' | 'vehicles' | 'tracks' | 'classification';

function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [activeTab, setActiveTab] = useState<TabId>('sessions');
  const [filterTrack, setFilterTrack] = useState('');
  const [showSessionForm, setShowSessionForm] = useState(false);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const addSession = (session: Session) => {
    setState(prev => ({
      ...prev,
      sessions: [...prev.sessions, session]
    }));
    setShowSessionForm(false);
  };

  const addDriver = (name: string, team?: string, photoUrl?: string) => {
    const newDriver: Driver = {
      id: crypto.randomUUID(),
      name,
      team,
      photoUrl
    };
    setState(prev => ({
      ...prev,
      drivers: [...prev.drivers, newDriver]
    }));
  };

  const removeDriver = (id: string) => {
    setState(prev => ({
      ...prev,
      drivers: prev.drivers.filter(d => d.id !== id)
    }));
  };

  const addVehicle = (name: string, specifications?: string, photoUrl?: string) => {
    const newVehicle: Vehicle = { id: crypto.randomUUID(), name, specifications, photoUrl };
    setState(prev => ({
      ...prev,
      vehicles: [...prev.vehicles, newVehicle]
    }));
  };

  const removeVehicle = (id: string) => {
    setState(prev => ({
      ...prev,
      vehicles: prev.vehicles.filter(v => v.id !== id)
    }));
  };

  const addTrack = (name: string, lengthKm?: number) => {
    const newTrack: Track = { id: crypto.randomUUID(), name, lengthKm };
    setState(prev => ({
      ...prev,
      tracks: [...prev.tracks, newTrack]
    }));
  };

  const removeTrack = (id: string) => {
    setState(prev => ({
      ...prev,
      tracks: prev.tracks.filter(t => t.id !== id)
    }));
  };

  const deleteSession = (id: string) => {
    setState(prev => ({
      ...prev,
      sessions: prev.sessions.filter(s => s.id !== id)
    }));
  };

  const filteredSessions = filterTrack
    ? state.sessions.filter(s => s.trackId === filterTrack)
    : state.sessions;

  const tabs = [
    { id: 'sessions', label: 'Sessioni', icon: '🏁' },
    { id: 'classification', label: 'Classifiche', icon: '🏆' },
    { id: 'drivers', label: 'Piloti', icon: '👨' },
    { id: 'vehicles', label: 'Veicoli', icon: '🏍️' },
    { id: 'tracks', label: 'Piste', icon: '📍' }
  ];

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif' }}>
      <header>
        <h1>🏍️ Lap Timer</h1>
        <p>Tracciamento tempi giri per piloti e motocicli</p>
      </header>

      <ErrorBoundary>
        <main>
          <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

          {activeTab === 'sessions' && (
          <section className="fade-in">
            <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
              <button
                onClick={() => setShowSessionForm(true)}
                style={{
                  padding: '12px 20px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '500',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                ➕ Nuova Sessione
              </button>
            </div>

            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '15px' }}>
              <select
                value={filterTrack}
                onChange={e => setFilterTrack(e.target.value)}
                style={{
                  flex: 1,
                  padding: '12px',
                  borderRadius: '8px',
                  border: '1px solid #d1d5db',
                  fontSize: '14px'
                }}
              >
                <option value="">Tutte le piste</option>
                {state.tracks.map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>

              {filteredSessions.length > 0 && (
                <ExportCSV sessions={filteredSessions} />
              )}
            </div>

            {state.sessions.length > 0 ? (
              <section className="fade-in">
                <h3>📋 Sessioni ({filteredSessions.length})</h3>
                {filteredSessions.length === 0 ? (
                  <div className="empty-state">
                    <p>Nessuna sessione per questa pista</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {filteredSessions.map(session => (
                      <LapTable
                        key={session.id}
                        session={session}
                        onDelete={() => deleteSession(session.id)}
                      />
                    ))}
                  </div>
                )}
              </section>
            ) : (
              <div className="empty-state">
                <p>🚗 Nessuna sessione registrata</p>
                <p style={{ fontSize: '14px', marginTop: '8px', color: '#6b7280' }}>
                  Crea un pilota, veicolo e pista, quindi inizia una sessione
                </p>
              </div>
            )}
          </section>
        )}

        {activeTab === 'classification' && (
          <section className="fade-in">
            <Classification
              sessions={filteredSessions}
              drivers={state.drivers}
              vehicles={state.vehicles}
              tracks={state.tracks}
            />
            {state.sessions.length > 0 && (
              <Stats sessions={filteredSessions} style={{ marginTop: '16px' }} />
            )}
          </section>
        )}

        {activeTab === 'drivers' && (
          <section className="fade-in">
            <Drivers
              drivers={state.drivers}
              addDriver={addDriver}
              removeDriver={removeDriver}
            />
            {state.sessions.length > 0 && (
              <Stats sessions={filteredSessions} style={{ marginTop: '16px' }} />
            )}
          </section>
        )}

        {activeTab === 'vehicles' && (
          <section className="fade-in">
            <Vehicles
              vehicles={state.vehicles}
              addVehicle={addVehicle}
              removeVehicle={removeVehicle}
            />
          </section>
        )}

        {activeTab === 'tracks' && (
          <section className="fade-in">
            <Tracks
              tracks={state.tracks}
              addTrack={addTrack}
              removeTrack={removeTrack}
            />
          </section>
        )}
        </main>
      </ErrorBoundary>

      {showSessionForm && (
        <div className="modal-overlay">
          <div className="modal-content" style={{
            maxWidth: '500px',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <SessionForm
              state={{
                drivers: state.drivers,
                vehicles: state.vehicles,
                tracks: state.tracks
              }}
              addSession={addSession}
              onCancel={() => setShowSessionForm(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;