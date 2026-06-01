import './Sidebar.css';

export default function Sidebar({ currentPage, onPageChange }) {
  const menuItems = [
    { id: 'home', label: 'Главная', icon: '🏠' },
    { id: 'builds', label: 'Сборки', icon: '⚙️' },
    { id: 'history', label: 'История', icon: '📜' },
    { id: 'favorites', label: 'Избранные', icon: '⭐' },
    { id: 'settings', label: 'Настройки', icon: '⚡' },
    { id: 'profile', label: 'Профиль', icon: '👤' },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">🎮</span>
          <span className="logo-text">VailaCraft</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <button
            key={item.id}
            className={`nav-button ${currentPage === item.id ? 'active' : ''}`}
            onClick={() => onPageChange(item.id)}
            title={item.label}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p className="version">v1.0.0</p>
      </div>
    </div>
  );
}
