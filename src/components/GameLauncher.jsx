import { useState } from 'react';
import './GameLauncher.css';

export default function GameLauncher({ profiles, selectedProfile, onProfileSelect }) {
  const [isLaunching, setIsLaunching] = useState(false);
  const [launchMessage, setLaunchMessage] = useState('');

  const handleLaunch = async () => {
    if (!selectedProfile) {
      setLaunchMessage('Выберите профиль для запуска');
      return;
    }

    setIsLaunching(true);
    setLaunchMessage('Подготовка к запуску...');

    try {
      // Simulate launch delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      setLaunchMessage('Игра запущена! Приятной игры на VailaCraft!');
      setTimeout(() => setLaunchMessage(''), 5000);
    } catch (error) {
      setLaunchMessage('Ошибка при запуске игры');
    } finally {
      setIsLaunching(false);
    }
  };

  return (
    <div className="game-launcher">
      <div className="profile-selector">
        <label htmlFor="profile-select">Выберите профиль:</label>
        <select
          id="profile-select"
          value={selectedProfile?.id || ''}
          onChange={(e) => {
            const profile = profiles.find(p => p.id === e.target.value);
            onProfileSelect(profile);
          }}
          className="profile-select"
        >
          {profiles.length === 0 ? (
            <option value="">Нет профилей</option>
          ) : (
            profiles.map(profile => (
              <option key={profile.id} value={profile.id}>
                {profile.name}
              </option>
            ))
          )}
        </select>
      </div>

      {selectedProfile && (
        <div className="profile-details">
          <h3>{selectedProfile.name}</h3>
          <p className="version-info">Версия: 1.20.1</p>
          <p className="mods-info">Моды: {selectedProfile.mods_count || 0}</p>
        </div>
      )}

      <button
        className={`launch-button ${isLaunching ? 'launching' : ''}`}
        onClick={handleLaunch}
        disabled={isLaunching || profiles.length === 0}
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

      {profiles.length === 0 && (
        <div className="no-profiles">
          <p>У вас нет профилей. Создайте профиль в разделе "Профили"</p>
        </div>
      )}
    </div>
  );
}
