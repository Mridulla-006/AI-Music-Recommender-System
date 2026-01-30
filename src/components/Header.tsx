import React from 'react';
import { Music } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-gradient-to-r from-purple-900 via-purple-800 to-pink-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="flex items-center justify-center space-x-4 mb-6">
          <div className="p-3 bg-white bg-opacity-20 rounded-full">
            <Music className="h-8 w-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">MoodTunes </h1>
        </div>
        
      </div>
    </header>
  );
}