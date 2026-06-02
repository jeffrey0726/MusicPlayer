import React from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import { X, Youtube } from 'lucide-react';

const LoginModal = ({ onSuccess, onClose }) => {
  const login = useGoogleLogin({
    onSuccess: onSuccess,
    onError: () => console.log('Login Failed'),
    scope: 'https://www.googleapis.com/auth/youtube.readonly'
  });

  return (
    <div className="modal-overlay animate-fade-in">
      <div className="glass-panel modal-content">
        <button className="btn-icon close-btn" onClick={onClose}>
          <X size={20} />
        </button>
        <h2>Connect to YouTube</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          We need your permission to access your YouTube playlists and saved music.
        </p>
        
        <button 
          className="btn-primary" 
          style={{ justifyContent: 'center', marginTop: '10px' }}
          onClick={() => login()}
        >
          <Youtube size={20} />
          Sign in with Google
        </button>

        <div className="env-warning">
          <strong>Note:</strong> Ensure you have added your Google Client ID to your environment variables (.env file) or the App.jsx file.
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
