import { Session } from '../types';

interface ExportCSVProps {
  sessions: Session[];
}

export default function ExportCSV({ sessions }: ExportCSVProps) {
  const handleExport = () => {
    if (sessions.length === 0) return;

    const header = 'Driver,Vehicle,Track,Date,Lap,Time,BestLap,Timestamp\n';
    const rows = sessions.flatMap(session =>
      session.laps.map(lap =>
        `${session.driverName},${session.vehicleName},${session.trackName},${session.date},${lap.lapNumber},${formatTime(lap.timeMs)},${lap.bestLap ? 'Yes' : 'No'},${lap.timestamp}`
      )
    );
    const csv = header + rows.join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `lap-times-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatTime = (ms: number): string => {
    const mins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    const centis = Math.floor((ms % 10000) / 10);
    return `${mins}:${secs.toString().padStart(2, '0')}.${centis.toString().padStart(2, '0')}`;
  };

  return (
    <button onClick={handleExport} style={{ padding: '10px 20px' }}>
      📥 Esporta CSV
    </button>
  );
}