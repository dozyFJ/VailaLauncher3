import './ServerInfo.css';

export default function ServerInfo() {
  const serverStats = {
    name: 'VailaCraft',
    status: 'Online',
    players: '45/100',
    version: '1.20.1',
    address: 'play.vailacraft.com',
    uptime: '99.8%',
  };

  return (
    <div className="server-info-card">
      <div className="server-header">
        <h2>{serverStats.name}</h2>
        <span className={`status-badge ${serverStats.status.toLowerCase()}`}>
          {serverStats.status}
        </span>
      </div>

      <div className="info-grid">
        <div className="info-item">
          <span className="label">Игроки</span>
          <span className="value">{serverStats.players}</span>
        </div>
        <div className="info-item">
          <span className="label">Версия</span>
          <span className="value">{serverStats.version}</span>
        </div>
        <div className="info-item">
          <span className="label">IP</span>
          <span className="value small">{serverStats.address}</span>
        </div>
        <div className="info-item">
          <span className="label">Uptime</span>
          <span className="value">{serverStats.uptime}</span>
        </div>
      </div>

      <div className="connect-info">
        <p className="hint">Сервер: {serverStats.address}</p>
      </div>
    </div>
  );
}
