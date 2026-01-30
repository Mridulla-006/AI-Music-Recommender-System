/*import React, { useState, useEffect, useRef } from 'react';
import { Camera, Play, Pause, RefreshCw } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000';

interface EmotionData {
  emotion: string;
  confidence: number;
  color: string;
  bgGradient: string;
}

const emotions: EmotionData[] = [
  { emotion: 'Happy', confidence: 0, color: 'text-yellow-500', bgGradient: 'from-yellow-400 to-orange-500' },
  { emotion: 'Sad', confidence: 0, color: 'text-blue-500', bgGradient: 'from-blue-400 to-indigo-500' },
  { emotion: 'Angry', confidence: 0, color: 'text-red-500', bgGradient: 'from-red-400 to-pink-500' },
  { emotion: 'Surprised', confidence: 0, color: 'text-purple-500', bgGradient: 'from-purple-400 to-purple-600' },
  { emotion: 'Neutral', confidence: 0, color: 'text-gray-500', bgGradient: 'from-gray-400 to-gray-600' }
];

interface EmotionDetectorProps {
  onEmotionChange: (emotion: string) => void;
}

export function EmotionDetector({ onEmotionChange }: EmotionDetectorProps) {
  const [isActive, setIsActive] = useState(false);
  const [currentEmotions, setCurrentEmotions] = useState(emotions);
  const [dominantEmotion, setDominantEmotion] = useState('neutral');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const captureFrame = (): string | null => {
    if (!videoRef.current || !canvasRef.current) return null;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    return canvas.toDataURL('image/jpeg', 0.8);
  };

  const analyzeEmotion = async () => {
    if (!videoRef.current || isProcessing) return;
    setIsProcessing(true);

    try {
      const frameData = captureFrame();
      if (!frameData) {
        console.error('Failed to capture frame');
        return;
      }

      const response = await fetch(`${API_BASE_URL}/analyze-video-frame`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ frame: frameData, timestamp: new Date().toISOString() })
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();

      const newEmotions = emotions.map(emotion => {
        const found = data.emotions.find((e: any) => e.emotion.toLowerCase() === emotion.emotion.toLowerCase());
        return { ...emotion, confidence: found ? found.confidence : 0 };
      });

      setCurrentEmotions(newEmotions);
      setDominantEmotion(data.dominant_emotion);
      onEmotionChange(data.dominant_emotion);
    } catch (error) {
      console.error('Error analyzing emotion:', error);
      simulateEmotionDetection();
    } finally {
      setIsProcessing(false);
    }
  };

  const simulateEmotionDetection = () => {
    const newEmotions = emotions.map(emotion => ({ ...emotion, confidence: Math.random() * 100 }));
    const dominant = newEmotions.reduce((prev, current) => prev.confidence > current.confidence ? prev : current);
    setCurrentEmotions(newEmotions);
    setDominantEmotion(dominant.emotion.toLowerCase());
    onEmotionChange(dominant.emotion.toLowerCase());
  };

  const startDetection = async () => {
    setCameraError(null);
    setIsProcessing(false);

    try {
      console.log("🎥 Requesting camera access...");
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280, max: 1920 },
          height: { ideal: 720, max: 1080 },
          facingMode: "user",
          frameRate: { ideal: 30 },
        },
      });

      console.log("✅ Camera stream received:", stream);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        try {
          await videoRef.current.play();
          console.log("✅ Video is playing!");
        } catch (playError) {
          console.error("❌ Error calling video.play():", playError);
        }
      }

      setIsActive(true);
      intervalRef.current = setInterval(analyzeEmotion, 3000);
    } catch (error) {
      console.error("❌ Error accessing camera:", error);
      if (error instanceof Error) {
        if (error.name === "NotAllowedError") setCameraError("Camera access denied. Please allow permissions.");
        else if (error.name === "NotFoundError") setCameraError("No camera found. Please connect a camera.");
        else if (error.name === "NotReadableError") setCameraError("Camera is already in use.");
        else setCameraError("Unable to access camera. Please check settings.");
      }
    }
  };

  const stopDetection = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsActive(false);
    setCurrentEmotions(emotions);
    setCameraError(null);
    setIsProcessing(false);
  };

  useEffect(() => {
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8">
      <canvas ref={canvasRef} style={{ display: 'none' }} />

      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Real-Time Emotion Detection</h2>
        <p className="text-gray-600">
          Using DeepFace AI and Computer Vision
          {isProcessing && <span className="ml-2 text-blue-600">• Processing...</span>}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left side: Camera + Buttons */
        /*<div className="space-y-6">
          <div className="relative bg-gray-900 rounded-xl overflow-hidden aspect-video">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              style={{ transform: 'scaleX(-1)', border: '2px solid red', display: isActive ? 'block' : 'none' }}
              className="w-full h-full object-cover"
            />
            {!isActive && (
              <div className="flex items-center justify-center h-full text-gray-500 absolute inset-0">
                <div className="text-center">
                  <Camera className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p>Camera feed will appear here</p>
                </div>
              </div>
            )}
            {isActive && (
              <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                LIVE
              </div>
            )}
          </div>

          {/* Buttons below the video */
          /*<div className="flex justify-center space-x-4">
            {!isActive ? (
              <button
                onClick={startDetection}
                className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-medium transition-colors"
              >
                <Play className="h-5 w-5" />
                <span>Start Detection</span>
              </button>
            ) : (
              <button
                onClick={stopDetection}
                className="flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-medium transition-colors"
              >
                <Pause className="h-5 w-5" />
                <span>Stop Detection</span>
              </button>
            )}

            {isActive && (
              <button
                onClick={analyzeEmotion}
                className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-medium transition-colors disabled:opacity-50"
                disabled={isProcessing}
              >
                <RefreshCw className="h-5 w-5" />
                <span>{isProcessing ? 'Processing...' : 'Analyze Now'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Right side: Detected Emotions */
        /*<div className="space-y-6">
          <h3 className="text-xl font-semibold text-gray-800">Detected Emotions</h3>
          <div className="space-y-4">
            {currentEmotions.map((emotion) => (
              <div key={emotion.emotion} className="relative">
                <div className="flex justify-between items-center mb-2">
                  <span className={`font-medium ${emotion.color}`}>{emotion.emotion}</span>
                  <span className="text-sm text-gray-600">{emotion.confidence.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${emotion.bgGradient} transition-all duration-500 ease-out`}
                    style={{ width: `${emotion.confidence}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          {isActive && (
            <div
              className={`p-6 rounded-xl bg-gradient-to-r ${
                currentEmotions.find(e => e.emotion.toLowerCase() === dominantEmotion)?.bgGradient || 'from-gray-400 to-gray-600'
              } text-white text-center`}
            >
              <h4 className="text-lg font-semibold mb-2">Dominant Emotion</h4>
              <p className="text-2xl font-bold capitalize">{dominantEmotion}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}*/

import React, { useState, useEffect, useRef } from 'react';
import { Camera, Play, Pause, RefreshCw } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000';

interface EmotionData {
  emotion: string;
  confidence: number;
  color: string;
  bgGradient: string;
}

const emotions: EmotionData[] = [
  { emotion: 'Happy', confidence: 0, color: 'text-yellow-500', bgGradient: 'from-yellow-400 to-orange-500' },
  { emotion: 'Sad', confidence: 0, color: 'text-blue-500', bgGradient: 'from-blue-400 to-indigo-500' },
  { emotion: 'Angry', confidence: 0, color: 'text-red-500', bgGradient: 'from-red-400 to-pink-500' },
  { emotion: 'Surprised', confidence: 0, color: 'text-purple-500', bgGradient: 'from-purple-400 to-purple-600' },
  { emotion: 'Neutral', confidence: 0, color: 'text-gray-500', bgGradient: 'from-gray-400 to-gray-600' }
];

interface EmotionDetectorProps {
  onEmotionChange: (emotion: string) => void;
}

export function EmotionDetector({ onEmotionChange }: EmotionDetectorProps) {
  const [isActive, setIsActive] = useState(false);
  const [currentEmotions, setCurrentEmotions] = useState(emotions);
  const [dominantEmotion, setDominantEmotion] = useState('neutral');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const captureFrame = (): string | null => {
    if (!videoRef.current || !canvasRef.current) return null;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    return canvas.toDataURL('image/jpeg', 0.8);
  };

  const analyzeEmotion = async () => {
    if (!videoRef.current || isProcessing) return;
    setIsProcessing(true);

    try {
      const frameData = captureFrame();
      if (!frameData) {
        console.error('Failed to capture frame');
        return;
      }

      const response = await fetch(`${API_BASE_URL}/analyze-video-frame`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ frame: frameData, timestamp: new Date().toISOString() })
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();

      const newEmotions = emotions.map(emotion => {
        const found = data.emotions.find((e: any) => e.emotion.toLowerCase() === emotion.emotion.toLowerCase());
        return { ...emotion, confidence: found ? found.confidence : 0 };
      });

      setCurrentEmotions(newEmotions);
      setDominantEmotion(data.dominant_emotion);
      onEmotionChange(data.dominant_emotion);
    } catch (error) {
      console.error('Error analyzing emotion:', error);
      simulateEmotionDetection();
    } finally {
      setIsProcessing(false);
    }
  };

  const simulateEmotionDetection = () => {
    const newEmotions = emotions.map(emotion => ({ ...emotion, confidence: Math.random() * 100 }));
    const dominant = newEmotions.reduce((prev, current) => prev.confidence > current.confidence ? prev : current);
    setCurrentEmotions(newEmotions);
    setDominantEmotion(dominant.emotion.toLowerCase());
    onEmotionChange(dominant.emotion.toLowerCase());
  };

  const startDetection = async () => {
    setCameraError(null);
    setIsProcessing(false);

    try {
      console.log("🎥 Requesting camera access...");
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280, max: 1920 },
          height: { ideal: 720, max: 1080 },
          facingMode: "user",
          frameRate: { ideal: 30 },
        },
      });

      console.log("✅ Camera stream received:", stream);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        try {
          await videoRef.current.play();
          console.log("✅ Video is playing!");
        } catch (playError) {
          console.error("❌ Error calling video.play():", playError);
        }
      }

      setIsActive(true);
    } catch (error) {
      console.error("❌ Error accessing camera:", error);
      if (error instanceof Error) {
        if (error.name === "NotAllowedError") setCameraError("Camera access denied. Please allow permissions.");
        else if (error.name === "NotFoundError") setCameraError("No camera found. Please connect a camera.");
        else if (error.name === "NotReadableError") setCameraError("Camera is already in use.");
        else setCameraError("Unable to access camera. Please check settings.");
      }
    }
  };

  const stopDetection = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsActive(false);
    setCurrentEmotions(emotions);
    setCameraError(null);
    setIsProcessing(false);
  };

  useEffect(() => {
    return () => { 
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8">
      <canvas ref={canvasRef} style={{ display: 'none' }} />

      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Real-Time Emotion Detection</h2>
        <p className="text-gray-600">
          {isProcessing && <span className="ml-2 text-blue-600">• Processing...</span>}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left side: Camera + Buttons */}
        <div className="space-y-6">
          <div className="relative bg-gray-900 rounded-xl overflow-hidden aspect-video">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              style={{ transform: 'scaleX(-1)', border: '2px solid red', display: isActive ? 'block' : 'none' }}
              className="w-full h-full object-cover"
            />
            {!isActive && (
              <div className="flex items-center justify-center h-full text-gray-500 absolute inset-0">
                <div className="text-center">
                  <Camera className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p>Camera feed will appear here</p>
                </div>
              </div>
            )}
            {isActive && (
              <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                LIVE
              </div>
            )}
          </div>

          {/* Buttons below the video */}
          <div className="flex justify-center space-x-4">
            {!isActive ? (
              <button
                onClick={startDetection}
                className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-medium transition-colors"
              >
                <Play className="h-5 w-5" />
                <span>Start Detection</span>
              </button>
            ) : (
              <button
                onClick={stopDetection}
                className="flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-medium transition-colors"
              >
                <Pause className="h-5 w-5" />
                <span>Stop Detection</span>
              </button>
            )}

            {isActive && (
              <button
                onClick={analyzeEmotion}
                className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-medium transition-colors disabled:opacity-50"
                disabled={isProcessing}
              >
                <RefreshCw className="h-5 w-5" />
                <span>{isProcessing ? 'Processing...' : 'Analyze Now'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Right side: Detected Emotions */}
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-gray-800">Detected Emotions</h3>
          <div className="space-y-4">
            {currentEmotions.map((emotion) => (
              <div key={emotion.emotion} className="relative">
                <div className="flex justify-between items-center mb-2">
                  <span className={`font-medium ${emotion.color}`}>{emotion.emotion}</span>
                  <span className="text-sm text-gray-600">{emotion.confidence.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${emotion.bgGradient} transition-all duration-500 ease-out`}
                    style={{ width: `${emotion.confidence}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          {isActive && (
            <div
              className={`p-6 rounded-xl bg-gradient-to-r ${
                currentEmotions.find(e => e.emotion.toLowerCase() === dominantEmotion)?.bgGradient || 'from-gray-400 to-gray-600'
              } text-white text-center`}
            >
              <h4 className="text-lg font-semibold mb-2">Dominant Emotion</h4>
              <p className="text-2xl font-bold capitalize">{dominantEmotion}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


