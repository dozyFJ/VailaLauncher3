import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import ServerInfo from './ServerInfo';
import GameLauncher from './GameLauncher';
import ProfileManager from './ProfileManager';
import './Launcher.css';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_SUPABASE_ANON_KEY
);

export default function Launcher({ session }) {
  const [activeTab, setActiveTab] = useState('launch');
  const [profiles, setProfiles] = useState([]);
  const [selectedProfile, setSelectedProfile] = useState(null);

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', session.user.id);

    if (!error && data) {
      setProfiles(data);
      if (data.length > 0 && !selectedProfile) {
        setSelectedProfile(data[0]);
      }
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="launcher-container">
      <div className="launcher-header">
        <div className="header-content">
          <h1 className="launcher-title">VailaCraft Launcher</h1>
          <p className="username">Игрок: {session.user.email}</p>
        </div>
        <button onClick={handleLogout} className="logout-button">
          Выход
        </button>
      </div>

      <div className="launcher-main">
        <ServerInfo />

        <div className="launcher-content">
          <div className="tabs">
            <button
              className={`tab ${activeTab === 'launch' ? 'active' : ''}`}
              onClick={() => setActiveTab('launch')}
            >
              Запуск
            </button>
            <button
              className={`tab ${activeTab === 'profiles' ? 'active' : ''}`}
              onClick={() => setActiveTab('profiles')}
            >
              Профили
            </button>
            <button
              className={`tab ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              Параметры
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'launch' && (
              <GameLauncher
                profiles={profiles}
                selectedProfile={selectedProfile}
                onProfileSelect={setSelectedProfile}
              />
            )}
            {activeTab === 'profiles' && (
              <ProfileManager
                profiles={profiles}
                onProfilesUpdate={fetchProfiles}
              />
            )}
            {activeTab === 'settings' && (
              <div className="settings-panel">
                <h2>Параметры игры</h2>
                <p>Параметры скоро будут доступны</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
