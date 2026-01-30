import React, { useEffect, useState } from "react";

interface Song {
  title: string;
  artist: string;
  url: string;
}

interface Props {
  currentEmotion: string;
}

export const PlaylistRecommendations: React.FC<Props> = ({ currentEmotion }) => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!currentEmotion) return;

    const fetchSongs = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `http://localhost:5000/recommend-songs?emotion=${currentEmotion.toLowerCase()}`
        );

        const data = await response.json();
        if (data.songs) {
          setSongs(data.songs);
        } else {
          setSongs([]);
        }
      } catch (error) {
        console.error("Error fetching songs:", error);
        setSongs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSongs();
  }, [currentEmotion]);

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Recommended Songs</h2>
        <p className="text-gray-600">
          Based on your current emotion:{" "}
          <span className="font-semibold capitalize text-purple-600">
            {currentEmotion}
          </span>
        </p>
      </div>

      {loading && (
        <p className="text-center text-gray-500">Loading songs...</p>
      )}

      {!loading && songs.length === 0 && (
        <p className="text-center text-gray-500">No songs found.</p>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {songs.map((song, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {song.title}
            </h3>
            <p className="text-gray-600 mb-4">by {song.artist}</p>
            <a
              href={song.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
            >
              Listen on Spotify
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
