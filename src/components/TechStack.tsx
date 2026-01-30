import React from 'react';
import { Brain, Camera, Music, Server, Smartphone, Cpu } from 'lucide-react';

interface TechItem {
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const techStack: TechItem[] = [
  {
    name: "DeepFace AI",
    description: "Advanced facial emotion recognition using convolutional neural networks",
    icon: <Brain className="h-8 w-8" />,
    color: "from-blue-500 to-cyan-500"
  },
  {
    name: "OpenCV",
    description: "Real-time computer vision for image capture and processing",
    icon: <Camera className="h-8 w-8" />,
    color: "from-green-500 to-emerald-500"
  },
  {
    name: "Spotify Web API",
    description: "Integration with Spotify's music streaming platform",
    icon: <Music className="h-8 w-8" />,
    color: "from-purple-500 to-pink-500"
  },
  {
    name: "Flask Backend",
    description: "Python web framework for API development and integration",
    icon: <Server className="h-8 w-8" />,
    color: "from-orange-500 to-red-500"
  },
  {
    name: "Cross-Platform",
    description: "Responsive design for web, mobile, and desktop deployment",
    icon: <Smartphone className="h-8 w-8" />,
    color: "from-indigo-500 to-purple-500"
  },
  {
    name: "Real-Time Processing",
    description: "Live emotion analysis with millisecond response times",
    icon: <Cpu className="h-8 w-8" />,
    color: "from-teal-500 to-blue-500"
  }
];

export function TechStack() {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Technology Stack
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Powered by cutting-edge AI, computer vision, and cloud technologies
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techStack.map((tech, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${tech.color} text-white mb-4 group-hover:scale-110 transition-transform`}>
                {tech.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-3">{tech.name}</h3>
              <p className="text-gray-600 leading-relaxed">{tech.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">System Architecture</h3>
            <p className="text-gray-600 leading-relaxed">
              The system integrates computer vision, deep learning, and cloud-based music streaming 
              services to deliver an interactive user experience. Real-time facial emotion detection 
              using DeepFace is processed through Flask backend APIs, which interface with Spotify's 
              Web API to dynamically generate personalized playlists based on detected emotions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}