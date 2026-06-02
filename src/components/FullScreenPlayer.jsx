import React, { useState, useRef, useEffect } from 'react';
import YouTube from 'react-youtube';
import { Play, Pause, SkipBack, SkipForward, ChevronDown, MoreHorizontal } from 'lucide-react';
import { usePlayer } from '../store/PlayerContext';
import './FullScreenPlayer.css';

const FullScreenPlayer = () => {
  const { currentTrack, isPlaying, setIsPlaying, playNext, playPrevious, setCurrentTrack } = usePlayer();
  const [player, setPlayer] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const progressInterval = useRef(null);

  const opts = {
    height: '0',
    width: '0',
    playerVars: {
      autoplay: 1,
      controls: 0,
      disablekb: 1,
      fs: 0,
      modestbranding: 1,
      playsinline: 1
    },
  };

  if (currentTrack?.id === '9_068Ekk_fs') {
    opts.playerVars.listType = 'playlist';
    opts.playerVars.list = 'RD9_068Ekk_fs';
  }

  const onReady = (event) => {
    setPlayer(event.target);
  };

  const onStateChange = (event) => {
    const videoData = event.target.getVideoData();
    if (videoData && videoData.video_id && videoData.video_id !== currentTrack?.id) {
      setCurrentTrack({
        id: videoData.video_id,
        title: videoData.title,
        artist: videoData.author,
        thumbnail: `https://i.ytimg.com/vi/${videoData.video_id}/hqdefault.jpg`
      });
    }

    if (event.data === 1) {
      setIsPlaying(true);
      setDuration(event.target.getDuration());
      startProgressTracking(event.target);
    } else if (event.data === 2 || event.data === 0) {
      setIsPlaying(false);
      stopProgressTracking();
    }
    
    if (event.data === 0) {
      if (currentTrack?.id === '9_068Ekk_fs') {
         // Mix auto-plays next
      } else {
         playNext();
      }
    }
  };

  const startProgressTracking = (playerInstance) => {
    stopProgressTracking();
    progressInterval.current = setInterval(() => {
      setCurrentTime(playerInstance.getCurrentTime());
    }, 1000);
  };

  const stopProgressTracking = () => {
    if (progressInterval.current) {
      clearInterval(progressInterval.current);
    }
  };

  useEffect(() => {
    if (player) {
      if (isPlaying) {
        player.playVideo();
      } else {
        player.pauseVideo();
      }
    }
  }, [isPlaying, player]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    if (player) {
      const newTime = parseFloat(e.target.value);
      player.seekTo(newTime, true);
      setCurrentTime(newTime);
    }
  };

  const formatTime = (time) => {
    if (isNaN(time) || time < 0) return '0:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (!currentTrack) return null;

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;
  const thumbnailUrl = currentTrack.thumbnail;

  return (
    <div className="full-screen-player animate-fade-in">
      {/* Dynamic Background Aura */}
      <div 
        className="aura-background" 
        style={{ backgroundImage: `url(${thumbnailUrl})` }}
      />
      <div className="aura-overlay" />

      {/* Top Bar */}
      <div className="player-top-bar">
        <button className="btn-icon">
          <ChevronDown size={28} />
        </button>
        <h3>Now Playing</h3>
        <button className="btn-icon">
          <MoreHorizontal size={28} />
        </button>
      </div>

      {/* Center Record Vinyl */}
      <div className="record-container">
        <div className={`vinyl-record ${isPlaying ? 'spinning' : 'spinning paused'}`}>
          <img src={thumbnailUrl} alt={currentTrack.title} className="album-art" />
          <div className="album-art-hole" />
        </div>
      </div>

      {/* Controls & Track Info */}
      <div className="player-controls-section">
        <div className="track-info-center">
          <h2 dangerouslySetInnerHTML={{ __html: currentTrack.title }}></h2>
          <p>{currentTrack.artist}</p>
        </div>

        <div className="progress-container">
          <input 
            type="range" 
            className="progress-bar" 
            min="0" 
            max={duration || 100} 
            value={currentTime} 
            onChange={handleSeek}
            style={{ '--progress': `${progressPercent}%` }}
          />
          <div className="time-row">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className="playback-buttons">
          <button className="btn-icon" onClick={playPrevious}>
            <SkipBack size={32} />
          </button>
          
          <button className="play-btn-large" onClick={handlePlayPause}>
            {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" style={{ marginLeft: '4px' }} />}
          </button>
          
          <button className="btn-icon" onClick={playNext}>
            <SkipForward size={32} />
          </button>
        </div>
      </div>

      <div className="hidden-player">
        <YouTube 
          videoId={currentTrack.id} 
          opts={opts} 
          onReady={onReady} 
          onStateChange={onStateChange} 
        />
      </div>
    </div>
  );
};

export default FullScreenPlayer;
