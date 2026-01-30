import React from 'react';
import { Zap, Shield, Smartphone, Headphones, BarChart3, Globe } from 'lucide-react';

const features = [
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Real-Time Analysis",
    description: "Instant emotion detection with sub-second response times using advanced AI algorithms."
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Privacy Focused",
    description: "All processing happens locally. Your facial data never leaves your device."
  },
  {
    icon: <Smartphone className="h-6 w-6" />,
    title: "Cross-Platform",
    description: "Works seamlessly across web browsers, mobile apps, and desktop applications."
  },
  {
    icon: <Headphones className="h-6 w-6" />,
    title: "Curated Playlists",
    description: "Hand-picked music collections that perfectly match your current emotional state."
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: "Learning Algorithm",
    description: "Continuously improves recommendations based on your listening patterns and feedback."
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: "Global Music Library",
    description: "Access to millions of songs from Spotify's extensive catalog worldwide."
  }
];

export function Features() {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Key Features
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the next generation of personalized music discovery
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl border border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                <div className="p-2 bg-purple-100 text-purple-600 rounded-lg group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 ml-3">{feature.title}</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}