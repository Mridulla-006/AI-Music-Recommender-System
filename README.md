# MoodTunes AI - Emotion-Based Music Recommendations

A real-time facial emotion detection system that provides personalized Spotify music recommendations based on your current mood.

## Features

- **Real-time Emotion Detection**: Uses DeepFace AI and OpenCV for accurate facial emotion analysis
- **Spotify Integration**: Connects to your Spotify account for real playlists and music playback
- **7 Emotion Categories**: Happy, Sad, Angry, Surprised, Fearful, Disgusted, Neutral
- **Live Camera Feed**: Real-time video processing with privacy-focused local analysis
- **Responsive Design**: Works on desktop and mobile devices

## Technology Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for styling
- Lucide React for icons
- Vite for development and building

### Backend
- Python Flask API
- DeepFace for emotion recognition
- OpenCV for computer vision
- TensorFlow for AI models

### APIs
- Spotify Web API for music data and playback
- Real-time video processing

## Setup Instructions

### Prerequisites
- Node.js 16+ and npm
- Python 3.8+
- Spotify Developer Account
- Webcam/Camera access

### 1. Clone and Install Frontend
```bash
# Install frontend dependencies
npm install

# Start development server
npm run dev
```

### 2. Set up Spotify Integration
1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard/applications)
2. Create a new app
3. Add `http://localhost:5173/callback` to Redirect URIs
4. Copy your Client ID and Client Secret
5. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```
6. Fill in your Spotify credentials in `.env`

### 3. Set up Python Backend
```bash
# Navigate to backend directory
cd backend

# Run installation script
python install.py

# Start the backend server
python run.py
```

### 4. Access the Application
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- Health check: http://localhost:5000/health

## How It Works

1. **Camera Access**: User grants camera permissions
2. **Video Capture**: Real-time video feed from webcam
3. **Frame Analysis**: Video frames sent to Python backend every 3 seconds
4. **Emotion Detection**: DeepFace AI analyzes facial expressions
5. **Spotify Search**: System searches for playlists matching detected emotion
6. **Music Recommendations**: Real Spotify playlists displayed with playback options

## API Endpoints

### Backend (Python Flask)
- `GET /health` - Health check
- `POST /analyze-video-frame` - Analyze emotion from video frame

### Spotify Web API Integration
- User authentication via OAuth 2.0
- Playlist search based on emotion keywords
- Real-time playlist fetching and display

## Privacy & Security

- **Local Processing**: All video analysis happens locally
- **No Data Storage**: Facial data is not stored or transmitted
- **Secure Authentication**: OAuth 2.0 for Spotify integration
- **HTTPS Ready**: Supports secure connections for production

## Development

### Project Structure
```
moodtunes-ai/
├── src/
│   ├── components/          # React components
│   ├── services/           # API services
│   └── App.tsx            # Main application
├── backend/               # Python Flask backend
│   ├── app.py            # Main Flask application
│   ├── requirements.txt   # Python dependencies
│   └── install.py        # Setup script
└── README.md
```

### Environment Variables
```bash
VITE_SPOTIFY_CLIENT_ID=your_client_id
VITE_SPOTIFY_CLIENT_SECRET=your_client_secret
VITE_SPOTIFY_REDIRECT_URI=http://localhost:5173/callback
```

### Building for Production
```bash
# Build frontend
npm run build

# Preview production build
npm run preview
```

## Troubleshooting

### Common Issues

1. **Camera not working**
   - Grant camera permissions in browser
   - Ensure no other apps are using the camera
   - Use HTTPS or localhost for camera access

2. **Backend connection failed**
   - Ensure Python backend is running on port 5000
   - Check if all Python dependencies are installed
   - Verify virtual environment is activated

3. **Spotify authentication issues**
   - Verify Client ID and Client Secret in `.env`
   - Check redirect URI matches Spotify app settings
   - Ensure Spotify app is not in development mode restrictions

4. **Emotion detection not working**
   - Ensure adequate lighting for face detection
   - Position face clearly in camera view
   - Check backend logs for processing errors

### Performance Optimization
- Reduce video frame analysis frequency if needed
- Ensure adequate system resources (4GB+ RAM recommended)
- Close unnecessary applications during use

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational and demonstration purposes. Please respect Spotify's API terms of service and ensure proper licensing for any commercial use.

## Support

For issues and questions:
1. Check the troubleshooting section
2. Review browser console for errors
3. Check backend terminal output
4. Ensure all prerequisites are met