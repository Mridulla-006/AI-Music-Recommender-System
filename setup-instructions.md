# MoodTunes AI - Complete Setup Instructions

## Overview
This project consists of two parts:
1. **Frontend**: React/TypeScript web application
2. **Backend**: Python Flask API for real emotion detection

## Quick Start

### 1. Download the Project
- Export/download all project files to your local machine
- Extract to a folder (e.g., `moodtunes-ai`)

### 2. Set Up Frontend
```bash
# Navigate to project root
cd moodtunes-ai

# Install dependencies
npm install

# Start development server
npm run dev
```

### 3. Set Up Backend (for Real Emotion Detection)
```bash
# Navigate to backend folder
cd backend

# Run installation script
python install.py

# Start the backend server
python run.py
```

## Detailed Setup

### Frontend Setup
The frontend is a React application with TypeScript and Tailwind CSS.

**Requirements:**
- Node.js 16+ 
- npm or yarn

**Commands:**
```bash
npm install          # Install dependencies
npm run dev         # Start development server
npm run build       # Build for production
npm run preview     # Preview production build
```

### Backend Setup
The backend provides real emotion detection using AI models.

**Requirements:**
- Python 3.8+
- At least 4GB RAM
- Webcam access

**Installation Options:**

**Option 1: Automatic (Recommended)**
```bash
cd backend
python install.py    # Installs everything automatically
python run.py        # Starts the server
```

**Option 2: Manual**
```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate
# macOS/Linux  
source venv/bin/activate

pip install -r requirements.txt
python app.py
```

## How It Works

### Without Backend (Demo Mode)
- Camera shows your video feed
- Emotions are randomly generated for demonstration
- All UI features work, but no real AI analysis

### With Backend (Full AI Mode)
- Camera captures your video feed
- Frames are sent to Python backend every 3 seconds
- DeepFace AI analyzes your facial expressions
- Real emotion percentages are returned and displayed
- Music recommendations update based on actual emotions

## API Endpoints

Once the backend is running on `http://localhost:5000`:

- `GET /health` - Check if server is running
- `POST /analyze-video-frame` - Analyze emotion from video frame

## Troubleshooting

### Frontend Issues
- **Port already in use**: Change port with `npm run dev -- --port 3001`
- **Dependencies**: Delete `node_modules` and run `npm install` again

### Backend Issues
- **Python version**: Ensure Python 3.8+ is installed
- **Memory issues**: Close other applications, ensure 4GB+ RAM available
- **Camera access**: Grant camera permissions in browser
- **TensorFlow issues**: Try `pip install tensorflow==2.13.0 --no-cache-dir`

### Connection Issues
- **CORS errors**: Backend includes CORS headers for localhost
- **API not found**: Ensure backend is running on port 5000
- **Camera permissions**: Use HTTPS or localhost for camera access

## Project Structure

```
moodtunes-ai/
├── src/                    # Frontend React code
│   ├── components/         # React components
│   ├── App.tsx            # Main app component
│   └── main.tsx           # Entry point
├── backend/               # Python backend
│   ├── app.py            # Flask server
│   ├── requirements.txt   # Python dependencies
│   ├── install.py        # Installation script
│   └── run.py            # Quick start script
├── package.json          # Frontend dependencies
└── setup-instructions.md # This file
```

## Next Steps

1. **Start Frontend**: `npm run dev`
2. **Start Backend**: `cd backend && python run.py`
3. **Open Browser**: Visit the localhost URL shown in terminal
4. **Test Camera**: Click "Start Detection" 
5. **Verify AI**: Check if emotions change based on your expressions

## Production Deployment

For production use, consider:
- HTTPS for camera access
- Authentication/authorization
- Rate limiting on API
- Database for storing user preferences
- Cloud deployment (AWS, Google Cloud, etc.)

## Support

If you encounter issues:
1. Check the troubleshooting section above
2. Ensure all requirements are met
3. Verify both frontend and backend are running
4. Check browser console for errors
5. Check terminal output for server errors