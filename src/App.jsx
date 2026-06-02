import React, { useState, useEffect } from 'react';
import { GoogleOAuthProvider, useGoogleLogin } from '@react-oauth/google';
import Header from './components/Header';
import BottomPlayer from './components/BottomPlayer';
import TrackList from './components/TrackList';
import LoginModal from './components/LoginModal';
import { PlayerProvider } from './store/PlayerContext';
import './App.css';

function AppContent() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [accessToken, setAccessToken] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('yt_access_token');
    if (token) {
      setAccessToken(token);
      setIsAuthenticated(true);
    } else {
      setShowLoginModal(true);
    }
  }, []);

  const handleLoginSuccess = (tokenResponse) => {
    const token = tokenResponse.access_token;
    localStorage.setItem('yt_access_token', token);
    setAccessToken(token);
    setIsAuthenticated(true);
    setShowLoginModal(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('yt_access_token');
    setAccessToken('');
    setIsAuthenticated(false);
    setShowLoginModal(true);
  };

  return (
    <div className="app-container">
      <Header isAuthenticated={isAuthenticated} onLogout={handleLogout} />
      
      <main className="main-content">
        {isAuthenticated ? (
          <TrackList accessToken={accessToken} />
        ) : (
          <div className="welcome-screen animate-fade-in">
            <h1>Welcome to Aura Player</h1>
            <p>Please log in with Google to access your YouTube Music.</p>
            <button className="btn-primary" onClick={() => setShowLoginModal(true)}>
              Login with Google
            </button>
          </div>
        )}
      </main>

      {showLoginModal && (
        <LoginModal 
          onSuccess={handleLoginSuccess} 
          onClose={() => setShowLoginModal(false)} 
        />
      )}

      <BottomPlayer />
    </div>
  );
}

function App() {
  // Replace with your actual Google Client ID if needed, or pass via env
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || "YOUR_GOOGLE_CLIENT_ID";
  
  return (
    <GoogleOAuthProvider clientId={clientId}>
      <PlayerProvider>
        <AppContent />
      </PlayerProvider>
    </GoogleOAuthProvider>
  );
}

export default App;
