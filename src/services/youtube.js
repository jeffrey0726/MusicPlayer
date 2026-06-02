const API_BASE = 'https://www.googleapis.com/youtube/v3';

export const fetchPlaylists = async (accessToken) => {
  const response = await fetch(`${API_BASE}/playlists?part=snippet,contentDetails&mine=true&maxResults=50`, {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch playlists');
  }
  
  return response.json();
};

export const fetchPlaylistItems = async (accessToken, playlistId) => {
  const response = await fetch(`${API_BASE}/playlistItems?part=snippet,contentDetails&maxResults=50&playlistId=${playlistId}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch playlist items');
  }
  
  return response.json();
};

export const searchMusic = async (accessToken, query) => {
  // Using videoCategoryId=10 (Music) to filter somewhat, or just search query
  const response = await fetch(`${API_BASE}/search?part=snippet&maxResults=20&q=${encodeURIComponent(query)}&type=video&videoCategoryId=10`, {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });
  
  if (!response.ok) {
    throw new Error('Failed to search');
  }
  
  return response.json();
};
