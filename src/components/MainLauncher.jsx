import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import Sidebar from './Sidebar';
import Home from './pages/Home';
import Builds from './pages/Builds';
import History from './pages/History';
import Favorites from './pages/Favorites';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import './MainLauncher.css';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_SUPABASE_ANON_KEY
);

export default function MainLauncher({ session }) {
  const [currentPage, setCurrentPage] = useState('home');
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', session.user.id)
      .limit(1);

    if (!error && data && data.length > 0) {
      setUserProfile(data[0]);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'builds':
        return <Builds />;
      case 'history':
        return <History />;
      case 'favorites':
        return <Favorites />;
      case 'settings':
        return <Settings />;
      case 'profile':
        return <Profile userEmail={session.user.email} onLogout={handleLogout} />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="main-launcher">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <div className="launcher-content">
        <div className="page-container">
          {renderPage()}
        </div>
      </div>
    </div>
  );
}
