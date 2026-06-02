import React from 'react';
import Header from './components/Header';
import BottomPlayer from './components/BottomPlayer';
import TrackList from './components/TrackList';
import { PlayerProvider } from './store/PlayerContext';
import './App.css';

function AppContent() {
  return (
    <div className="app-container">
      <Header isAuthenticated={false} onLogout={() => {}} />
      
      <main className="main-content">
        <TrackList accessToken={null} />
      </main>

      <BottomPlayer />
    </div>
  );
}

function App() {
  return (
    <PlayerProvider>
      <AppContent />
    </PlayerProvider>
  );
}

export default App;
