import React from 'react';
import { Music, LogOut } from 'lucide-react';

const Header = ({ isAuthenticated, onLogout }) => {
  return (
    <header className="app-header">
      <div className="brand">
        <Music size={28} color="#6366f1" />
        <span>Aura</span>
      </div>
      {isAuthenticated && (
        <button className="btn-icon" onClick={onLogout} title="Logout">
          <LogOut size={20} />
        </button>
      )}
    </header>
  );
};

export default Header;
