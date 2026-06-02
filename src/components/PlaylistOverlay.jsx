import React, { useState } from 'react';
import { searchMusic } from '../services/youtube';
import { usePlayer } from '../store/PlayerContext';
import { Search, Loader2 } from 'lucide-react';
import './PlaylistOverlay.css';

const PlaylistOverlay = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [tracks, setTracks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const { playTrack, setQueue, currentTrack, isPlaying } = usePlayer();

  const toggleOverlay = () => {
    setIsExpanded(!isExpanded);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    try {
      setLoading(true);
      const data = await searchMusic(null, searchQuery); // API key used internally
      
      const mappedTracks = data.items.map(item => ({
        id: item.id.videoId,
        title: item.snippet.title,
        artist: item.snippet.channelTitle,
        thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.default?.url
      }));
      
      setTracks(mappedTracks);
      // Auto expand on search
      if (!isExpanded) setIsExpanded(true);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayTrack = (track, index) => {
    setQueue(tracks);
    playTrack(track);
    // Optional: close overlay after selecting a track for full immersion
    // setIsExpanded(false); 
  };

  return (
    <div className={`playlist-overlay ${isExpanded ? 'expanded' : ''}`}>
      <div className="overlay-header" onClick={toggleOverlay}>
        <div className="drag-bar"></div>
        <span className="overlay-title">Up Next / Search</span>
      </div>

      <div className="overlay-content">
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input-wrapper">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search for songs or artists..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </form>

        <div className="list-content">
          {loading ? (
            <div className="loading-state">
              <Loader2 size={32} className="spinner" />
            </div>
          ) : (
            <div className="track-list">
              {tracks.map((track, index) => (
                <div 
                  key={track.id} 
                  className={`track-item ${currentTrack?.id === track.id ? 'playing' : ''}`}
                  onClick={() => handlePlayTrack(track, index)}
                >
                  <img src={track.thumbnail} alt={track.title} className="track-thumb" />
                  <div className="track-details">
                    <h4 dangerouslySetInnerHTML={{ __html: track.title }}></h4>
                    <p>{track.artist}</p>
                  </div>
                  {currentTrack?.id === track.id && (
                    <div className="playing-indicator">
                      <div className={`bar ${isPlaying ? 'animating' : ''}`}></div>
                      <div className={`bar ${isPlaying ? 'animating' : ''}`}></div>
                      <div className={`bar ${isPlaying ? 'animating' : ''}`}></div>
                    </div>
                  )}
                </div>
              ))}
              {tracks.length === 0 && !loading && (
                <div className="empty-state">No tracks in queue. Search to add some!</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlaylistOverlay;
