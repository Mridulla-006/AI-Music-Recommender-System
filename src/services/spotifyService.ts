const CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = import.meta.env.VITE_SPOTIFY_CLIENT_SECRET;
const REDIRECT_URI = import.meta.env.VITE_SPOTIFY_REDIRECT_URI || 'http://localhost:5173/callback';

interface SpotifyTrack {
  id: string;
  name: string;
  artists: { name: string }[];
  album: {
    name: string;
    images: { url: string }[];
  };
  preview_url: string | null;
  external_urls: {
    spotify: string;
  };
}

interface SpotifyPlaylist {
  id: string;
  name: string;
  description: string;
  images: { url: string }[];
  tracks: {
    total: number;
    items: { track: SpotifyTrack }[];
  };
  external_urls: {
    spotify: string;
  };
}

class SpotifyService {
  private accessToken: string | null = null;
  private refreshToken: string | null = null;

  constructor() {
    // Load tokens from localStorage
    this.accessToken = localStorage.getItem('spotify_access_token');
    this.refreshToken = localStorage.getItem('spotify_refresh_token');
  }

  // Generate Spotify authorization URL
  getAuthUrl(): string {
    const scopes = [
      'user-read-private',
      'user-read-email',
      'playlist-read-private',
      'playlist-read-collaborative',
      'user-library-read',
      'streaming',
      'user-read-playback-state',
      'user-modify-playback-state'
    ].join(' ');

    const params = new URLSearchParams({
      response_type: 'code',
      client_id: CLIENT_ID,
      scope: scopes,
      redirect_uri: REDIRECT_URI,
      state: Math.random().toString(36).substring(7)
    });

    return `https://accounts.spotify.com/authorize?${params.toString()}`;
  }

  // Exchange authorization code for access token
  async getAccessToken(code: string): Promise<boolean> {
    try {
      const response = await fetch('https://accounts.spotify.com/api/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': `Basic ${btoa(`${CLIENT_ID}:${CLIENT_SECRET}`)}`
        },
        body: new URLSearchParams({
          grant_type: 'authorization_code',
          code: code,
          redirect_uri: REDIRECT_URI
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get access token');
      }

      const data = await response.json();
      this.accessToken = data.access_token;
      this.refreshToken = data.refresh_token;

      // Store tokens
      localStorage.setItem('spotify_access_token', this.accessToken);
      if (this.refreshToken) {
        localStorage.setItem('spotify_refresh_token', this.refreshToken);
      }

      return true;
    } catch (error) {
      console.error('Error getting access token:', error);
      return false;
    }
  }

  // Refresh access token
  async refreshAccessToken(): Promise<boolean> {
    if (!this.refreshToken) return false;

    try {
      const response = await fetch('https://accounts.spotify.com/api/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': `Basic ${btoa(`${CLIENT_ID}:${CLIENT_SECRET}`)}`
        },
        body: new URLSearchParams({
          grant_type: 'refresh_token',
          refresh_token: this.refreshToken
        })
      });

      if (!response.ok) {
        throw new Error('Failed to refresh token');
      }

      const data = await response.json();
      this.accessToken = data.access_token;
      localStorage.setItem('spotify_access_token', this.accessToken);

      return true;
    } catch (error) {
      console.error('Error refreshing token:', error);
      return false;
    }
  }

  // Make authenticated API request
  private async apiRequest(endpoint: string, options: RequestInit = {}): Promise<any> {
    if (!this.accessToken) {
      throw new Error('No access token available');
    }

    const response = await fetch(`https://api.spotify.com/v1${endpoint}`, {
      ...options,
      headers: {
        'Authorization': `Bearer ${this.accessToken}`,
        'Content-Type': 'application/json',
        ...options.headers
      }
    });

    if (response.status === 401) {
      // Token expired, try to refresh
      const refreshed = await this.refreshAccessToken();
      if (refreshed) {
        // Retry the request with new token
        return this.apiRequest(endpoint, options);
      } else {
        throw new Error('Authentication failed');
      }
    }

    if (!response.ok) {
      throw new Error(`Spotify API error: ${response.status}`);
    }

    return response.json();
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!this.accessToken;
  }

  // Get user profile
  async getUserProfile() {
    return this.apiRequest('/me');
  }

  // Search for playlists based on emotion
  async searchPlaylistsByEmotion(emotion: string): Promise<SpotifyPlaylist[]> {
    const emotionQueries: { [key: string]: string[] } = {
      happy: ['happy', 'upbeat', 'feel good', 'positive', 'energetic'],
      sad: ['sad', 'melancholy', 'emotional', 'heartbreak', 'blues'],
      angry: ['rock', 'metal', 'intense', 'aggressive', 'punk'],
      surprised: ['electronic', 'experimental', 'unique', 'discovery'],
      neutral: ['chill', 'ambient', 'focus', 'background', 'calm'],
      fearful: ['dark', 'atmospheric', 'ambient', 'mysterious'],
      disgusted: ['alternative', 'indie', 'underground', 'experimental']
    };

    const queries = emotionQueries[emotion] || emotionQueries.neutral;
    const allPlaylists: SpotifyPlaylist[] = [];

    for (const query of queries.slice(0, 2)) { // Limit to 2 queries to avoid rate limits
      try {
        const response = await this.apiRequest(`/search?q=${encodeURIComponent(query)}&type=playlist&limit=10`);
        const playlists = response.playlists.items.map((playlist: any) => ({
          id: playlist.id,
          name: playlist.name,
          description: playlist.description || '',
          images: playlist.images || [],
          tracks: { total: playlist.tracks.total, items: [] },
          external_urls: playlist.external_urls
        }));
        allPlaylists.push(...playlists);
      } catch (error) {
        console.error(`Error searching for ${query}:`, error);
      }
    }

    // Remove duplicates and return top 4
    const uniquePlaylists = allPlaylists.filter((playlist, index, self) => 
      index === self.findIndex(p => p.id === playlist.id)
    );

    return uniquePlaylists.slice(0, 4);
  }

  // Get playlist tracks
  async getPlaylistTracks(playlistId: string): Promise<SpotifyTrack[]> {
    try {
      const response = await this.apiRequest(`/playlists/${playlistId}/tracks?limit=20`);
      return response.items.map((item: any) => item.track).filter((track: any) => track);
    } catch (error) {
      console.error('Error getting playlist tracks:', error);
      return [];
    }
  }

  // Get featured playlists (fallback)
  async getFeaturedPlaylists(): Promise<SpotifyPlaylist[]> {
    try {
      const response = await this.apiRequest('/browse/featured-playlists?limit=10');
      return response.playlists.items.map((playlist: any) => ({
        id: playlist.id,
        name: playlist.name,
        description: playlist.description || '',
        images: playlist.images || [],
        tracks: { total: playlist.tracks.total, items: [] },
        external_urls: playlist.external_urls
      }));
    } catch (error) {
      console.error('Error getting featured playlists:', error);
      return [];
    }
  }

  // Logout
  logout() {
    this.accessToken = null;
    this.refreshToken = null;
    localStorage.removeItem('spotify_access_token');
    localStorage.removeItem('spotify_refresh_token');
  }
}

export const spotifyService = new SpotifyService();
export type { SpotifyPlaylist, SpotifyTrack };