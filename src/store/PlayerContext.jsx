import React, { createContext, useState, useContext } from 'react';

const PlayerContext = createContext();

export const usePlayer = () => useContext(PlayerContext);

export const PlayerProvider = ({ children }) => {
  const initialTrack = {
    id: '9_068Ekk_fs',
    title: 'YouTube Mix',
    artist: 'Auto-generated',
    thumbnail: 'https://i.ytimg.com/vi/9_068Ekk_fs/hqdefault.jpg'
  };
  const [currentTrack, setCurrentTrack] = useState(initialTrack);
  const [isPlaying, setIsPlaying] = useState(true); // Attempt autoplay
  const [queue, setQueue] = useState([initialTrack]);
  
  const playTrack = (track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (currentTrack) {
      setIsPlaying(!isPlaying);
    }
  };

  const playNext = () => {
    if (queue.length > 0) {
      const currentIndex = queue.findIndex(t => t.id === currentTrack?.id);
      if (currentIndex !== -1 && currentIndex < queue.length - 1) {
        playTrack(queue[currentIndex + 1]);
      }
    }
  };

  const playPrevious = () => {
    if (queue.length > 0) {
      const currentIndex = queue.findIndex(t => t.id === currentTrack?.id);
      if (currentIndex > 0) {
        playTrack(queue[currentIndex - 1]);
      }
    }
  };

  return (
    <PlayerContext.Provider value={{
      currentTrack,
      isPlaying,
      queue,
      setQueue,
      playTrack,
      togglePlay,
      setIsPlaying,
      playNext,
      playPrevious,
      setCurrentTrack
    }}>
      {children}
    </PlayerContext.Provider>
  );
};
