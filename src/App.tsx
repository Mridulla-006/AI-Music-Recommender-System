import React, { useState } from 'react';
import { Header } from './components/Header';
import { EmotionDetector } from './components/EmotionDetector';
import { PlaylistRecommendations } from './components/PlaylistRecommendations';

function App() {
  const [currentEmotion, setCurrentEmotion] = useState('neutral');

  const handleEmotionChange = (emotion: string) => {
    setCurrentEmotion(emotion);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              
            </div>
            
            <EmotionDetector onEmotionChange={handleEmotionChange} />
          </div>
        </section>

        {/* Playlist Recommendations */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <PlaylistRecommendations currentEmotion={currentEmotion} />
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">MoodTunes </h3>
            
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;