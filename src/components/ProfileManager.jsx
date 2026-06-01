import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import './ProfileManager.css';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_SUPABASE_ANON_KEY
);

export default function ProfileManager({ profiles, onProfilesUpdate }) {
  const [newProfileName, setNewProfileName] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleCreateProfile = async (e) => {
    e.preventDefault();
    if (!newProfileName.trim()) {
      setMessage('Введите имя профиля');
      return;
    }

    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      const { error } = await supabase.from('profiles').insert({
        user_id: user.id,
        name: newProfileName,
        mods_count: 0,
      });

      if (error) throw error;
      setNewProfileName('');
      setMessage('Профиль создан успешно!');
      setTimeout(() => setMessage(''), 3000);
      onProfilesUpdate();
    } catch (error) {
      setMessage(`Ошибка: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProfile = async (profileId) => {
    if (!window.confirm('Вы уверены?')) return;

    try {
      const { error } = await supabase
        .from('profiles')
        .delete()
        .eq('id', profileId);

      if (error) throw error;
      setMessage('Профиль удалён');
      setTimeout(() => setMessage(''), 3000);
      onProfilesUpdate();
    } catch (error) {
      setMessage(`Ошибка: ${error.message}`);
    }
  };

  return (
    <div className="profile-manager">
      <div className="create-profile-form">
        <h3>Создать новый профиль</h3>
        <form onSubmit={handleCreateProfile}>
          <div className="form-group">
            <input
              type="text"
              value={newProfileName}
              onChange={(e) => setNewProfileName(e.target.value)}
              placeholder="Имя профиля"
              disabled={loading}
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Создание...' : 'Создать'}
            </button>
          </div>
        </form>
        {message && <p className="message">{message}</p>}
      </div>

      <div className="profiles-list">
        <h3>Ваши профили</h3>
        {profiles.length === 0 ? (
          <p className="empty">Профилей не найдено</p>
        ) : (
          <ul>
            {profiles.map(profile => (
              <li key={profile.id} className="profile-item">
                <div className="profile-info">
                  <h4>{profile.name}</h4>
                  <p>Моды: {profile.mods_count || 0}</p>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => handleDeleteProfile(profile.id)}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
