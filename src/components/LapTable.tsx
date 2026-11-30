import { Session } from '../types';

interface LapTableProps {
  session: Session;
  onDelete: () => void;
}

export default function LapTable({ session, onDelete }: LapTableProps) {
  const formatTime = (ms: number): string => {
    const mins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    const centis = Math.floor((ms % 10000) / 10);
    return `${mins}:${secs.toString().padStart(2, '0')}.${centis.toString().padStart(2, '0')}`;
  };

  const totalTime = session.laps.reduce((sum, lap) => sum + lap.timeMs, 0);

  return (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '20px',
      boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
      border: '1px solid #e5e7eb',
      marginBottom: '16px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div>
          <h3 style={{ margin: '0 0 8px', fontSize: '1.2rem', color: '#1f2937' }}>
            🏁 {session.driverName} - {session.vehicleName}
          </h3>
          <p style={{ margin: 0, color: '#6b7280', fontSize: '14px' }}>
            {session.trackName} • {session.date}
          </p>
        </div>
        <button
          onClick={onDelete}
          style={{
            padding: '8px 16px',
            background: '#fee2e2',
            color: '#dc2626',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          Elimina
        </button>
      </div>

      <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: '28px', fontWeight: '700', color: '#667eea' }}>
            {formatTime(totalTime)}
          </div>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>Totale</div>
        </div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: '28px', fontWeight: '700', color: '#10b981' }}>
            {formatTime(Math.min(...session.laps.map(l => l.timeMs)))}
          </div>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>Miglior Lap</div>
        </div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: '28px', fontWeight: '700', color: '#3b82f6' }}>
            {session.laps.length > 0 ? formatTime(Math.round(totalTime / session.laps.length)) : '0:00.00'}
          </div>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>Media</div>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f9fafb' }}>
              <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>#</th>
              <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>Tempo</th>
              <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>Split</th>
              <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>Note</th>
            </tr>
          </thead>
          <tbody>
            {session.laps.map((lap, index) => (
              <tr key={lap.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '12px', fontSize: '14px' }}>{index + 1}</td>
                <td style={{ padding: '12px', fontSize: '14px', fontFamily: 'monospace' }}>
                  {formatTime(lap.timeMs)}
                  {lap.bestLap && <span style={{ color: '#10b981', marginLeft: '8px' }}>✓</span>}
                </td>
                <td style={{ padding: '12px', fontSize: '14px' }}>
                  Lap {lap.lapNumber}
                </td>
                <td style={{ padding: '12px', fontSize: '14px' }}>{lap.notes || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}