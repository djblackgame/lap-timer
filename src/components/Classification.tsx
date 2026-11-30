import { Session, Driver, Vehicle, Track } from '../types';

interface ClassificationProps {
  sessions: Session[];
  drivers: Driver[];
  vehicles: Vehicle[];
  tracks: Track[];
}

export default function Classification({ sessions, drivers, vehicles, tracks }: ClassificationProps) {
  const formatTime = (ms: number): string => {
    const mins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    const centis = Math.floor((ms % 10000) / 10);
    return `${mins}:${secs.toString().padStart(2, '0')}.${centis.toString().padStart(2, '0')}`;
  };

  // Driver classification - best times
  const driverStats: Record<string, { bestTime: number; totalTime: number; laps: number; sessions: number; driver: Driver }> = {};

  sessions.forEach(session => {
    const driver = drivers.find(d => d.id === session.driverId);
    const driverName = session.driverName;

    if (!driverStats[driverName]) {
      driverStats[driverName] = {
        bestTime: Infinity,
        totalTime: 0,
        laps: 0,
        sessions: 0,
        driver: driver || { id: session.driverId, name: driverName }
      };
    }

    session.laps.forEach(lap => {
      driverStats[driverName].bestTime = Math.min(driverStats[driverName].bestTime, lap.timeMs);
      driverStats[driverName].totalTime += lap.timeMs;
      driverStats[driverName].laps += 1;
    });
    driverStats[driverName].sessions += 1;
  });

  const driverRanking = Object.entries(driverStats)
    .map(([name, data]) => ({ name, ...data }))
    .sort((a, b) => a.bestTime - b.bestTime);

  // Track classification - best lap per track
  const trackStats: Record<string, { bestTime: number; count: number; track: Track }> = {};

  sessions.forEach(session => {
    const track = tracks.find(t => t.id === session.trackId);
    const trackName = session.trackName;

    if (!trackStats[trackName]) {
      trackStats[trackName] = {
        bestTime: Infinity,
        count: 0,
        track: track || { id: session.trackId, name: trackName }
      };
    }

    session.laps.forEach(lap => {
      trackStats[trackName].bestTime = Math.min(trackStats[trackName].bestTime, lap.timeMs);
    });
    trackStats[trackName].count += session.laps.length;
  });

  const trackRanking = Object.entries(trackStats)
    .map(([name, data]) => ({ name, ...data }))
    .sort((a, b) => a.bestTime - b.bestTime);

  // Vehicle classification
  const vehicleStats: Record<string, { bestTime: number; totalTime: number; laps: number; vehicle: Vehicle }> = {};

  sessions.forEach(session => {
    const vehicle = vehicles.find(v => v.id === session.vehicleId);
    const vehicleName = session.vehicleName;

    if (!vehicleStats[vehicleName]) {
      vehicleStats[vehicleName] = {
        bestTime: Infinity,
        totalTime: 0,
        laps: 0,
        vehicle: vehicle || { id: session.vehicleId, name: vehicleName, type: 'motorcycle' }
      };
    }

    session.laps.forEach(lap => {
      vehicleStats[vehicleName].bestTime = Math.min(vehicleStats[vehicleName].bestTime, lap.timeMs);
      vehicleStats[vehicleName].totalTime += lap.timeMs;
      vehicleStats[vehicleName].laps += 1;
    });
  });

  const vehicleRanking = Object.entries(vehicleStats)
    .map(([name, data]) => ({ name, ...data }))
    .sort((a, b) => a.bestTime - b.bestTime);

  if (sessions.length === 0) {
    return (
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '20px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
        border: '1px solid #e5e7eb',
        marginBottom: '16px'
      }}>
        <h3 style={{ margin: '0 0 16px', fontSize: '1.2rem', color: '#1f2937' }}>🏆 Classifiche</h3>
        <div className="empty-state">
          <p>🏁 Nessuna sessione registrata</p>
          <p style={{ fontSize: '14px', marginTop: '8px', color: '#6b7280' }}>
            Crea sessioni per visualizzare le classifiche
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '20px',
      boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
      border: '1px solid #e5e7eb',
      marginBottom: '16px'
    }}>
      <h3 style={{ margin: '0 0 16px', fontSize: '1.2rem', color: '#1f2937' }}>🏆 Classifiche</h3>

      {/* Driver Classification */}
      <div style={{ marginBottom: '24px' }}>
        <h4 style={{ margin: '0 0 12px', fontSize: '1rem', color: '#4b5563' }}>👨 Pilastri (Miglior Tempo)</h4>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f9fafb' }}>
                <th style={{ padding: '10px', textAlign: 'left', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>Pos</th>
                <th style={{ padding: '10px', textAlign: 'left', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>Pilota</th>
                <th style={{ padding: '10px', textAlign: 'right', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>Miglior</th>
                <th style={{ padding: '10px', textAlign: 'right', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>Media</th>
                <th style={{ padding: '10px', textAlign: 'right', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>Laps</th>
              </tr>
            </thead>
            <tbody>
              {driverRanking.slice(0, 10).map((d, idx) => {
                const avgTime = d.totalTime / d.laps;
                return (
                  <tr key={d.name} style={{ borderBottom: '1px solid #f3f4f6' }}>
                    <td style={{ padding: '10px', fontSize: '14px', fontWeight: idx === 0 ? '700' : '500' }}>
                      #{idx + 1} {idx === 0 && '🥇'} {idx === 1 && '🥈'} {idx === 2 && '🥉'}
                    </td>
                    <td style={{ padding: '10px', fontSize: '14px' }}>
                      {d.driver?.team ? (
                        <>
                          {d.name} <span style={{ color: '#6b7280', fontSize: '12px' }}>({d.driver.team})</span>
                        </>
                      ) : d.name}
                    </td>
                    <td style={{ padding: '10px', fontSize: '14px', fontFamily: 'monospace', textAlign: 'right' }}>
                      {formatTime(d.bestTime)}
                    </td>
                    <td style={{ padding: '10px', fontSize: '14px', fontFamily: 'monospace', textAlign: 'right' }}>
                      {formatTime(avgTime)}
                    </td>
                    <td style={{ padding: '10px', fontSize: '14px', textAlign: 'right' }}>{d.laps}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Track Classification */}
      <div style={{ marginBottom: '24px' }}>
        <h4 style={{ margin: '0 0 12px', fontSize: '1rem', color: '#4b5563' }}>🏁 Classifica Piste</h4>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f9fafb' }}>
                <th style={{ padding: '10px', textAlign: 'left', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>Pos</th>
                <th style={{ padding: '10px', textAlign: 'left', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>Pista</th>
                <th style={{ padding: '10px', textAlign: 'right', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>Miglior Lap</th>
                <th style={{ padding: '10px', textAlign: 'right', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>Laps</th>
                {tracks.find(t => t.lengthKm)?.lengthKm && (
                  <th style={{ padding: '10px', textAlign: 'right', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>Lung.</th>
                )}
              </tr>
            </thead>
            <tbody>
              {trackRanking.map((t, idx) => (
                <tr key={t.name} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '10px', fontSize: '14px' }}>#{idx + 1}</td>
                  <td style={{ padding: '10px', fontSize: '14px' }}>{t.name}</td>
                  <td style={{ padding: '10px', fontSize: '14px', fontFamily: 'monospace', textAlign: 'right' }}>{formatTime(t.bestTime)}</td>
                  <td style={{ padding: '10px', fontSize: '14px', textAlign: 'right' }}>{t.count}</td>
                  {tracks.find(tr => tr.lengthKm)?.lengthKm && t.lengthKm && (
                    <td style={{ padding: '10px', fontSize: '14px', textAlign: 'right' }}>{t.lengthKm} km</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Vehicle Classification */}
      <div>
        <h4 style={{ margin: '0 0 12px', fontSize: '1rem', color: '#4b5563' }}>🏍️ Classifica Veicoli</h4>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f9fafb' }}>
                <th style={{ padding: '10px', textAlign: 'left', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>Pos</th>
                <th style={{ padding: '10px', textAlign: 'left', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>Veicolo</th>
                <th style={{ padding: '10px', textAlign: 'right', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>Miglior</th>
                <th style={{ padding: '10px', textAlign: 'right', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>Media</th>
                <th style={{ padding: '10px', textAlign: 'right', fontSize: '12px', color: '#6b7280', fontWeight: '500' }}>Laps</th>
              </tr>
            </thead>
            <tbody>
              {vehicleRanking.map((v, idx) => {
                const avgTime = v.totalTime / v.laps;
                return (
                  <tr key={v.name} style={{ borderBottom: '1px solid #f3f4f6' }}>
                    <td style={{ padding: '10px', fontSize: '14px' }}>#{idx + 1}</td>
                    <td style={{ padding: '10px', fontSize: '14px' }}>
                      <span style={{ marginRight: '8px' }}>🚗</span>
                      {v.name}
                    </td>
                    <td style={{ padding: '10px', fontSize: '14px', fontFamily: 'monospace', textAlign: 'right' }}>{formatTime(v.bestTime)}</td>
                    <td style={{ padding: '10px', fontSize: '14px', fontFamily: 'monospace', textAlign: 'right' }}>{formatTime(avgTime)}</td>
                    <td style={{ padding: '10px', fontSize: '14px', textAlign: 'right' }}>{v.laps}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}