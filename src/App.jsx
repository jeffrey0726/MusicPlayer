import React from 'react';
import FullScreenPlayer from './components/FullScreenPlayer';
import PlaylistOverlay from './components/PlaylistOverlay';
import { PlayerProvider } from './store/PlayerContext';
import './App.css';

function AppContent() {
  return (
    <div className="app-container">
      <main className="main-content">
        <FullScreenPlayer />
        <PlaylistOverlay />
      </main>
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
