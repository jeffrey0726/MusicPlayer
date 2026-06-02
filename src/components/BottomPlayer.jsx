import React, { useState, useRef, useEffect } from 'react';
import YouTube from 'react-youtube';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { usePlayer } from '../store/PlayerContext';
import './BottomPlayer.css';

const BottomPlayer = () => {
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

  // Automatically start the YouTube Mix if it's our default track
  if (currentTrack?.id === '9_068Ekk_fs') {
    opts.playerVars.listType = 'playlist';
    opts.playerVars.list = 'RD9_068Ekk_fs';
  }

  const onReady = (event) => {
    setPlayer(event.target);
  };

  const onStateChange = (event) => {
    // Sync current playing video data back to context if YouTube auto-plays the next song in a Mix
    const videoData = event.target.getVideoData();
    if (videoData && videoData.video_id && videoData.video_id !== currentTrack?.id) {
      setCurrentTrack({
        id: videoData.video_id,
        title: videoData.title,
        artist: videoData.author,
        thumbnail: `https://i.ytimg.com/vi/${videoData.video_id}/hqdefault.jpg`
      });
    }

    // YT.PlayerState.PLAYING is 1, PAUSED is 2, ENDED is 0
    if (event.data === 1) {
      setIsPlaying(true);
      setDuration(event.target.getDuration());
      startProgressTracking(event.target);
    } else if (event.data === 2 || event.data === 0) {
      setIsPlaying(false);
      stopProgressTracking();
    }
    
    // YT.PlayerState.ENDED is 0
    if (event.data === 0) {
      if (currentTrack?.id === '9_068Ekk_fs') {
         // Let YouTube mix auto-play next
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
    if (isNaN(time)) return '0:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (!currentTrack) {
    return null;
  }

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="bottom-player glass-panel animate-fade-in">
      <div className="progress-bar-container">
        <input 
          type="range" 
          className="progress-bar" 
          min="0" 
          max={duration || 100} 
          value={currentTime} 
          onChange={handleSeek}
          style={{ '--progress': `${progressPercent}%` }}
        />
      </div>
      
      <div className="player-content">
        <div className="track-info">
          <img src={currentTrack.thumbnail} alt={currentTrack.title} className="track-thumb-large" />
          <div className="track-details-player">
            <h4 dangerouslySetInnerHTML={{ __html: currentTrack.title }}></h4>
            <p>{currentTrack.artist}</p>
          </div>
        </div>

        <div className="player-controls">
          <button className="btn-icon" onClick={playPrevious}>
            <SkipBack size={24} />
          </button>
          
          <button className="btn-icon play-btn" onClick={handlePlayPause}>
            {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" />}
          </button>
          
          <button className="btn-icon" onClick={playNext}>
            <SkipForward size={24} />
          </button>
        </div>

        <div className="time-info">
          <span>{formatTime(currentTime)}</span>
          <span> / </span>
          <span>{formatTime(duration)}</span>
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

export default BottomPlayer;
