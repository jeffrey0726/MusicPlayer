import React, { useState, useEffect } from 'react';
import { fetchPlaylists, fetchPlaylistItems, searchMusic } from '../services/youtube';
import { usePlayer } from '../store/PlayerContext';
import { Play, Search, Library, ArrowLeft, Loader2 } from 'lucide-react';
import './TrackList.css';

const TrackList = ({ accessToken }) => {
  const [view, setView] = useState('playlists'); // playlists, search, tracks
  const [playlists, setPlaylists] = useState([]);
  const [currentPlaylist, setCurrentPlaylist] = useState(null);
  const [tracks, setTracks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const { playTrack, setQueue, currentTrack, isPlaying } = usePlayer();

  useEffect(() => {
    if (view === 'playlists') {
      loadPlaylists();
    }
  }, [view]);

  const loadPlaylists = async () => {
    try {
      setLoading(true);
      const data = await fetchPlaylists(accessToken);
      setPlaylists(data.items || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const openPlaylist = async (playlist) => {
    try {
      setLoading(true);
      setCurrentPlaylist(playlist);
      setView('tracks');
      const data = await fetchPlaylistItems(accessToken, playlist.id);
      
      const mappedTracks = data.items.map(item => ({
        id: item.contentDetails.videoId,
        title: item.snippet.title,
        artist: item.snippet.videoOwnerChannelTitle || 'Unknown Artist',
        thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.default?.url
      })).filter(t => t.title !== 'Private video' && t.title !== 'Deleted video');

      setTracks(mappedTracks);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    try {
      setLoading(true);
      setView('search');
      const data = await searchMusic(accessToken, searchQuery);
      
      const mappedTracks = data.items.map(item => ({
        id: item.id.videoId,
        title: item.snippet.title,
        artist: item.snippet.channelTitle,
        thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.default?.url
      }));
      
      setTracks(mappedTracks);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayTrack = (track, index) => {
    setQueue(tracks);
    playTrack(track);
  };

  return (
    <div className="tracklist-container animate-fade-in">
      <div className="nav-tabs">
        <button 
          className={`tab-btn ${view === 'playlists' ? 'active' : ''}`}
          onClick={() => setView('playlists')}
        >
          <Library size={18} /> Library
        </button>
        <button 
          className={`tab-btn ${view === 'search' ? 'active' : ''}`}
          onClick={() => setView('search')}
        >
          <Search size={18} /> Search
        </button>
      </div>

      {view === 'search' && (
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input-wrapper">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search for music..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </form>
      )}

      {view === 'tracks' && currentPlaylist && (
        <div className="playlist-header">
          <button className="btn-icon" onClick={() => setView('playlists')}>
            <ArrowLeft size={20} />
          </button>
          <h2>{currentPlaylist.snippet.title}</h2>
        </div>
      )}

      <div className="list-content">
        {loading ? (
          <div className="loading-state">
            <Loader2 size={32} className="spinner" />
          </div>
        ) : view === 'playlists' ? (
          <div className="grid-list">
            {playlists.map(playlist => (
              <div 
                key={playlist.id} 
                className="card glass-panel"
                onClick={() => openPlaylist(playlist)}
              >
                <div className="card-image-wrapper">
                  <img src={playlist.snippet.thumbnails?.high?.url || playlist.snippet.thumbnails?.default?.url} alt={playlist.snippet.title} />
                </div>
                <div className="card-info">
                  <h3>{playlist.snippet.title}</h3>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="track-list">
            {tracks.map((track, index) => (
              <div 
                key={track.id} 
                className={`track-item glass-panel ${currentTrack?.id === track.id ? 'playing' : ''}`}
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
            {tracks.length === 0 && !loading && view === 'search' && (
              <div className="empty-state">Search for songs to play</div>
            )}
            {tracks.length === 0 && !loading && view === 'tracks' && (
              <div className="empty-state">This playlist is empty</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackList;
