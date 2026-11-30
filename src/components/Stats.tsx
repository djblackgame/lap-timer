import { Session } from '../types';

interface StatsProps {
  sessions: Session[];
  style?: React.CSSProperties;
}

export default function Stats({ sessions, style }: StatsProps) {
  const statsByDriver: Record<string, { total: number; avg: number; best: number; count: number }> = {};

  sessions.forEach(session => {
    if (!statsByDriver[session.driverName]) {
      statsByDriver[session.driverName] = { total: 0, avg: 0, best: Infinity, count: 0 };
    }
    session.laps.forEach(lap => {
      statsByDriver[session.driverName].total += lap.timeMs;
      statsByDriver[session.driverName].count += 1;
      statsByDriver[session.driverName].best = Math.min(statsByDriver[session.driverName].best, lap.timeMs);
    });
  });

  Object.keys(statsByDriver).forEach(name => {
    statsByDriver[name].avg = statsByDriver[name].total / statsByDriver[name].count;
  });

  if (Object.keys(statsByDriver).length === 0) {
    return <p>Nessuna sessione registrata.</p>;
  }

  return (
    <div style={{ padding: '20px', ...style }}>
      <h3>Statistiche per Pilota</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ borderBottom: '1px solid #ccc', padding: '8px' }}>Pilota</th>
            <th style={{ borderBottom: '1px solid #ccc', padding: '8px' }}># Giri</th>
            <th style={{ borderBottom: '1px solid #ccc', padding: '8px' }}>Media</th>
            <th style={{ borderBottom: '1px solid #ccc', padding: '8px' }}>Migliore</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(statsByDriver).map(([name, data]) => (
            <tr key={name}>
              <td style={{ borderBottom: '1px solid #eee', padding: '8px' }}>{name}</td>
              <td style={{ borderBottom: '1px solid #eee', padding: '8px' }}>{data.count}</td>
              <td style={{ borderBottom: '1px solid #eee', padding: '8px' }}>
                {(data.avg / 60000).toFixed(3)} min
              </td>
              <td style={{ borderBottom: '1px solid #eee', padding: '8px' }}>
                {(data.best / 60000).toFixed(3)} min
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}