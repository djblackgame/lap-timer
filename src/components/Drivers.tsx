import { useState } from 'react';
import { Driver } from '../types';

interface DriversProps {
  drivers: Driver[];
  addDriver: (name: string, team?: string, photoUrl?: string) => void;
  removeDriver: (id: string) => void;
}

interface FileUploadProps {
  onFileSelected: (file: File) => void;
  currentUrl?: string;
  label?: string;
}

function PhotoUpload({ onFileSelected, currentUrl, label }: FileUploadProps) {
  const [preview, setPreview] = useState<string | null>(currentUrl || null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Seleziona un file immagine');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result as string);
      onFileSelected(file);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600', color: '#374151' }}>{label}</label>
      <div style={{ border: '2px dashed #d1d5db', borderRadius: '12px', padding: '20px', textAlign: 'center', background: '#fafbfc', cursor: 'pointer' }} onClick={() => document.getElementById('photo-input')?.click()}>
        {preview ? (
          <>
            <img src={preview} style={{ maxWidth: '150px', maxHeight: '150px', borderRadius: '8px', border: '2px solid #667eea', marginBottom: '10px' }} alt="Preview" />
            <div style={{ color: '#dc2626', cursor: 'pointer', fontSize: '14px' }}>🗑️ Rimuovi foto</div>
            <input type="file" id="photo-input" accept="image/*" style={{ display: 'none' }} onChange={handleFileChange} />
          </>
        ) : (
          <>
            <div style={{ fontSize: '40px', marginBottom: '10px' }}>📷</div>
            <div style={{ color: '#6b7280' }}>Clicca per caricare foto</div>
            <input type="file" id="photo-input" accept="image/*" style={{ display: 'none' }} onChange={handleFileChange} />
          </>
        )}
      </div>
    </div>
  );
}

export default function Drivers({ drivers, addDriver, removeDriver }: DriversProps) {
  const [name, setName] = useState('');
  const [team, setTeam] = useState('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  const handleAdd = () => {
    if (!name.trim()) return;
    addDriver(name.trim(), team.trim() || undefined, photoUrl || undefined);
    setName('');
    setTeam('');
    setPhotoFile(null);
    setPhotoUrl(null);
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
      <h2 style={{ margin: '0 0 24px', fontSize: '1.5rem', color: '#1f2937' }}>👤 Aggiungi Pilota</h2>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>Nome Pilota</label>
        <input
          type="text"
          placeholder="Inserisci nome pilota..."
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={(e: React.KeyboardEvent) => { if (e.key === 'Enter') handleAdd(); }}
          style={inputStyle}
          autoFocus
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>Team (opzionale)</label>
        <input
          type="text"
          placeholder="Nome team..."
          value={team}
          onChange={e => setTeam(e.target.value)}
          onKeyDown={(e: React.KeyboardEvent) => { if (e.key === 'Enter') handleAdd(); }}
          style={inputStyle}
        />
      </div>

      <PhotoUpload
        label="Foto Pilota (opzionale)"
        currentUrl={photoUrl}
        onFileSelected={(file) => { setPhotoFile(file); setPhotoUrl(URL.createObjectURL(file)); }}
      />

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
        ➕ Aggiungi Pilota
      </button>

      {drivers.length > 0 && (
        <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid #f3f4f6' }}>
          <h3 style={{ margin: '0 0 16px', fontSize: '1.1rem', color: '#1f2937' }}>Piloti Registrati ({drivers.length})</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
            {drivers.map(d => (
              <div
                key={d.id}
                style={{
                  background: '#f9fafb',
                  borderRadius: '12px',
                  padding: '16px',
                  border: '1px solid #e5e7eb',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {d.photoUrl && <img src={d.photoUrl} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} alt="Driver" />}
                  <div>
                    <span style={{ fontWeight: '600', color: '#1f2937', fontSize: '16px' }}>{d.name}</span>
                    {d.team && (
                      <span style={{ background: '#e0e7ff', color: '#4338ca', borderRadius: '6px', padding: '4px 10px', fontSize: '13px', marginLeft: '10px', fontWeight: '500' }}>
                        {d.team}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => removeDriver(d.id)}
                  style={{
                    alignSelf: 'flex-end',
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