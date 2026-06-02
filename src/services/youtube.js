const API_BASE = 'https://www.googleapis.com/youtube/v3';

// 取得環境變數中的 YouTube API Key
const getApiKey = () => import.meta.env.VITE_YOUTUBE_API_KEY || '';

export const fetchPlaylists = async () => {
  // 回傳預設的公開歌單，取代原本需要登入的個人播放清單
  return {
    items: [
      {
        id: 'PL4fGSI1pccsot-gZ83e5v3JqK-d6K6m1m', // Billboard Hot 100
        snippet: {
          title: 'Billboard Hot 100 告示牌熱門百大',
          thumbnails: { high: { url: 'https://i.ytimg.com/vi/lYBUbBu4W08/hqdefault.jpg' } }
        }
      },
      {
        id: 'PLw-VjHDlEOgvtnnnqWlTqByAtC7tXBg6D', // Top Hits 2024
        snippet: {
          title: 'Top Hits 2024 熱門金曲',
          thumbnails: { high: { url: 'https://i.ytimg.com/vi/CEvw_b0WlaE/hqdefault.jpg' } }
        }
      },
      {
        id: 'PLDIoUOhQQPlXr63I_vwF9GD8sAKh77dWU', // Lofi Hip Hop
        snippet: {
          title: 'Lofi Hip Hop 放鬆學習音樂',
          thumbnails: { high: { url: 'https://i.ytimg.com/vi/jfKfPfyJRdk/hqdefault.jpg' } }
        }
      }
    ]
  };
};

export const fetchPlaylistItems = async (_, playlistId) => {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error('Missing YouTube API Key');
  
  const response = await fetch(`${API_BASE}/playlistItems?part=snippet,contentDetails&maxResults=50&playlistId=${playlistId}&key=${apiKey}`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch playlist items');
  }
  
  return response.json();
};

export const searchMusic = async (_, query) => {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error('Missing YouTube API Key');

  // Using videoCategoryId=10 (Music) to filter somewhat, or just search query
  const response = await fetch(`${API_BASE}/search?part=snippet&maxResults=20&q=${encodeURIComponent(query)}&type=video&videoCategoryId=10&key=${apiKey}`);
  
  if (!response.ok) {
    throw new Error('Failed to search');
  }
  
  return response.json();
};
