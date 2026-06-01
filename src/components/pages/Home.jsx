import { useState } from 'react';
import './Home.css';

export default function Home() {
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [isLaunching, setIsLaunching] = useState(false);
  const [launchMessage, setLaunchMessage] = useState('');

  const profiles = [
    { id: 1, name: 'Survival', version: '1.20.1', icon: '🌍' },
    { id: 2, name: 'Creative', version: '1.20.1', icon: '🎨' },
    { id: 3, name: 'Skyblock', version: '1.20.1', icon: '☁️' },
  ];

  const handleLaunch = async () => {
    if (!selectedProfile) {
      setLaunchMessage('Выберите сборку для запуска');
      return;
    }

    setIsLaunching(true);
    setLaunchMessage('Подготовка к запуску...');

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setLaunchMessage(`Запуск сборки "${selectedProfile.name}"...`);
      await new Promise(resolve => setTimeout(resolve, 1500));
      setLaunchMessage('Игра запущена! Приятной игры на VailaCraft!');
      setTimeout(() => setLaunchMessage(''), 5000);
    } finally {
      setIsLaunching(false);
    }
  };

  return (
    <div className="home-page">
      <div className="home-header">
        <h1>VailaCraft Server</h1>
        <p className="server-status">🟢 Сервер онлайн</p>
      </div>

      <div className="server-stats">
        <div className="stat-card">
          <span className="stat-label">Игроков онлайн</span>
          <span className="stat-value">45/100</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Версия сервера</span>
          <span className="stat-value">1.20.1</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Uptime</span>
          <span className="stat-value">99.8%</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Пинг</span>
          <span className="stat-value">12ms</span>
        </div>
      </div>

      <div className="launcher-section">
        <h2>Выберите сборку</h2>
        <div className="profiles-grid">
          {profiles.map(profile => (
            <div
              key={profile.id}
              className={`profile-card ${selectedProfile?.id === profile.id ? 'selected' : ''}`}
              onClick={() => setSelectedProfile(profile)}
            >
              <div className="profile-icon">{profile.icon}</div>
              <h3>{profile.name}</h3>
              <p className="version">v{profile.version}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="launch-area">
        <button
          className={`launch-button ${isLaunching ? 'launching' : ''}`}
          onClick={handleLaunch}
          disabled={isLaunching || !selectedProfile}
        >
          {isLaunching ? (
            <>
              <span className="spinner"></span>
              Запуск...
            </>
          ) : (
            <>
              <span className="play-icon">▶</span>
              Запустить игру
            </>
          )}
        </button>

        {launchMessage && (
          <div className={`launch-message ${isLaunching ? 'loading' : 'success'}`}>
            {launchMessage}
          </div>
        )}
      </div>
    </div>
  );
}
