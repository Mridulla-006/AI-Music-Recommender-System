# MoodTunes AI Backend

Real-time facial emotion detection backend using DeepFace, OpenCV, and Flask.

## Features

- Real-time emotion analysis from webcam feed
- Support for 7 emotions: Happy, Sad, Angry, Surprised, Fearful, Disgusted, Neutral
- RESTful API endpoints
- CORS enabled for frontend integration
- Optimized for real-time processing

## Installation

### Prerequisites

- Python 3.8 or higher
- Webcam/Camera access
- At least 4GB RAM (for TensorFlow models)

### Quick Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Run the installation script:**
   ```bash
   python install.py
   ```

3. **Activate virtual environment:**
   
   **Windows:**
   ```bash
   venv\Scripts\activate
   ```
   
   **macOS/Linux:**
   ```bash
   source venv/bin/activate
   ```

4. **Start the server:**
   ```bash
   python app.py
   ```

### Manual Installation

If the automatic installation fails:

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows: venv\Scripts\activate
# macOS/Linux: source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python app.py
```

## API Endpoints

### Health Check
```
GET /health
```
Returns server status.

### Analyze Single Image
```
POST /analyze-emotion
Content-Type: application/json

{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "timestamp": "2024-01-01T12:00:00Z"
}
```

### Analyze Video Frame (Recommended)
```
POST /analyze-video-frame
Content-Type: application/json

{
  "frame": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "timestamp": "2024-01-01T12:00:00Z"
}
```

## Response Format

```json
{
  "emotions": [
    {"emotion": "Happy", "confidence": 85.2},
    {"emotion": "Neutral", "confidence": 10.1},
    {"emotion": "Sad", "confidence": 3.2},
    {"emotion": "Angry", "confidence": 1.1},
    {"emotion": "Surprised", "confidence": 0.3},
    {"emotion": "Fearful", "confidence": 0.1},
    {"emotion": "Disgusted", "confidence": 0.0}
  ],
  "dominant_emotion": "happy",
  "confidence": 85.2,
  "processing_time": "2024-01-01T12:00:00Z"
}
```

## Troubleshooting

### Common Issues

1. **TensorFlow Installation Issues:**
   ```bash
   pip install tensorflow==2.13.0 --no-cache-dir
   ```

2. **OpenCV Issues on Linux:**
   ```bash
   sudo apt-get update
   sudo apt-get install python3-opencv
   ```

3. **Memory Issues:**
   - Ensure at least 4GB RAM available
   - Close other applications
   - Reduce image resolution in frontend

4. **Camera Access Issues:**
   - Ensure camera permissions are granted
   - Check if other applications are using the camera
   - Try different detector backends in DeepFace

### Performance Optimization

- The API automatically resizes large images to 640px width
- Use `/analyze-video-frame` for real-time processing
- Consider reducing frame rate in frontend for better performance

## Development

### Adding New Features

1. **Custom Emotion Models:**
   - Replace DeepFace with custom trained models
   - Modify the analysis function in `app.py`

2. **Additional Analysis:**
   - Add age, gender, race detection
   - Implement face recognition features

3. **Database Integration:**
   - Store emotion history
   - User preference learning

### Testing

```bash
# Test health endpoint
curl http://localhost:5000/health

# Test with sample image (requires base64 encoded image)
curl -X POST http://localhost:5000/analyze-emotion \
  -H "Content-Type: application/json" \
  -d '{"image": "data:image/jpeg;base64,..."}'
```

## Security Notes

- This backend is for development/demo purposes
- For production, implement:
  - Authentication/Authorization
  - Rate limiting
  - Input validation
  - HTTPS encryption
  - Error logging and monitoring