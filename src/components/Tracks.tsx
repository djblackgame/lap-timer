import { useState } from 'react';
import { Track } from '../types';

interface TracksProps {
  tracks: Track[];
  addTrack: (name: string, lengthKm?: number) => void;
  removeTrack: (id: string) => void;
}

export default function Tracks({ tracks, addTrack, removeTrack }: TracksProps) {
  const [name, setName] = useState('');
  const [lengthKm, setLengthKm] = useState('');

  const handleAdd = () => {
    if (!name.trim()) return;
    addTrack(name.trim(), lengthKm ? parseFloat(lengthKm) : undefined);
    setName('');
    setLengthKm('');
  };

  const inputStyle = {
    width: '100%',
    padding: '16px',
    borderRadius: '10px',
    border: '2px solid #d1d5db',
    fontSize: '16px',
    outline: 'none',
    background: '#fafbfc',
    transition: 'all 0.2s'
  };

  return (
    <div style={{
      background: 'white',
      borderRadius: '20px',
      padding: '24px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
      border: '1px solid #e5e7eb',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      <h2 style={{ margin: '0 0 20px', fontSize: '1.5rem', color: '#1f2937' }}>🏁 Aggiungi Pista</h2>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>Nome Pista</label>
        <input
          type="text"
          placeholder="Inserisci nome pista..."
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={(e: React.KeyboardEvent) => { if (e.key === 'Enter') handleAdd(); }}
          style={inputStyle}
          autoFocus
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>Lunghezza (km, opzionale)</label>
        <input
          type="number"
          placeholder="Esempio: 4.2"
          value={lengthKm}
          onChange={e => setLengthKm(e.target.value)}
          style={{ ...inputStyle, min: '0', step: '0.01' }}
        />
      </div>

      <button
        onClick={handleAdd}
        disabled={!name.trim()}
        style={{
          width: '100%',
          padding: '16px',
          background: name.trim() ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#e5e7eb',
          color: 'white',
          border: 'none',
          borderRadius: '10px',
          cursor: name.trim() ? 'pointer' : 'not-allowed',
          fontSize: '16px',
          fontWeight: '600',
          transition: 'all 0.2s',
          boxShadow: name.trim() ? '0 4px 12px rgba(102, 126, 234, 0.3)' : 'none'
        }}
      >
        ➕ Aggiungi Pista
      </button>

      {tracks.length > 0 && (
        <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid #f3f4f6' }}>
          <h3 style={{ margin: '0 0 16px', fontSize: '1.1rem', color: '#1f2937' }}>Piste Registrate ({tracks.length})</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '12px' }}>
            {tracks.map(t => (
              <div
                key={t.id}
                style={{
                  background: '#f9fafb',
                  borderRadius: '12px',
                  padding: '16px',
                  border: '1px solid #e5e7eb',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '24px' }}>🏁</span>
                  <span style={{ fontWeight: '600', color: '#1f2937', fontSize: '16px' }}>{t.name}</span>
                </div>
                <button
                  onClick={() => removeTrack(t.id)}
                  style={{
                    width: '32px',
                    height: '32px',
                    background: '#fee2e2',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    color: '#dc2626',
                    fontSize: '18px',
                    lineHeight: '1',
                    transition: 'transform 0.1s'
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}