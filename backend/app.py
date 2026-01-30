

import os
import re
import io
import base64
import logging
import random
from flask import Flask, request, jsonify
from flask_cors import CORS

# --------------------------
# App Setup
# --------------------------
app = Flask(__name__)
CORS(app)  # allow frontend calls
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# --------------------------
# Song Database (Manual)
# --------------------------
EMOTION_TO_SONGS = {
    "happy": [
        {"title": "Happy", "artist": "Pharrell Williams",
            "url": "https://open.spotify.com/track/60nZcImufyMA1MKQY3dcCH"},
        {"title": "Can't Stop the Feeling!", "artist": "Justin Timberlake",
            "url": "https://open.spotify.com/track/6JV2JOEocMgcZxYSZelKcc"}
    ],
    "sad": [
        {"title": "Someone Like You", "artist": "Adele",
            "url": "https://open.spotify.com/track/4kflIGfjdZJW4ot2ioixTB"},
        {"title": "Fix You", "artist": "Coldplay",
            "url": "https://open.spotify.com/track/7LVHVU3tWfcxj5aiPFEW4Q"}
    ],
    "angry": [
        {"title": "Killing In The Name", "artist": "Rage Against The Machine",
            "url": "https://open.spotify.com/track/0d28khcov6AiegSCpG5TuT"},
        {"title": "Break Stuff", "artist": "Limp Bizkit",
            "url": "https://open.spotify.com/track/37M6nSl7GWqaGQg5v6bK6m"}
    ],
    "neutral": [
        {"title": "Weightless", "artist": "Marconi Union",
            "url": "https://open.spotify.com/track/5TfWezA3U2Gf5k9W7y7iD6"},
        {"title": "Sunset Lover", "artist": "Petit Biscuit",
            "url": "https://open.spotify.com/track/0Q0IVlqMV64kNLlwjPj0Hl"}
    ],
    "surprised": [
        {"title": "Wake Me Up", "artist": "Avicii",
            "url": "https://open.spotify.com/track/6Cp6mBbO4bEGattdJP2CVI"},
        {"title": "Viva La Vida", "artist": "Coldplay",
            "url": "https://open.spotify.com/track/1mea3bSkSGXuIRvnydlB5b"}
    ],
    "fearful": [
        {"title": "Creep", "artist": "Radiohead",
            "url": "https://open.spotify.com/track/3HfB5hBU0dmBt8T0iCmH42"},
        {"title": "Bury a Friend", "artist": "Billie Eilish",
            "url": "https://open.spotify.com/track/4SSnFejRGlZikf02HLewEF"}
    ],
    "disgusted": [
        {"title": "Smells Like Teen Spirit", "artist": "Nirvana",
            "url": "https://open.spotify.com/track/5ghIJDpPoe3CfHMGu71E6T"},
        {"title": "Boulevard of Broken Dreams", "artist": "Green Day",
            "url": "https://open.spotify.com/track/1hwJKpe0BPUsq6UUrwBWTw"}
    ]
}

# --------------------------
# Routes
# --------------------------

@app.route("/health", methods=["GET"])
def health_check():
    return jsonify({"status": "healthy", "message": "Emotion detection API is running"})


@app.route("/recommend-songs", methods=["GET"])
def recommend_songs():
    try:
        emotion = request.args.get("emotion", "").lower().strip()
        if not emotion:
            return jsonify({"error": "Emotion parameter is required"}), 400

        songs = EMOTION_TO_SONGS.get(emotion, EMOTION_TO_SONGS["neutral"])

        return jsonify({"emotion": emotion, "songs": songs})

    except Exception as e:
        logger.error(f"Error in recommend_songs: {str(e)}")
        return jsonify({"error": "Failed to fetch songs", "details": str(e)}), 500


@app.route("/analyze-video-frame", methods=["POST"])
def analyze_video_frame():
    try:
        data = request.get_json()
        if not data or "frame" not in data:
            return jsonify({"error": "Frame data missing"}), 400

        # 🎭 Fake emotions (mock detection)
        emotions = [
            {"emotion": emo, "confidence": random.uniform(0, 100)}
            for emo in ["happy", "sad", "angry", "neutral", "surprised"]
        ]
        dominant_emotion = max(emotions, key=lambda e: e["confidence"])["emotion"]

        return jsonify({
            "dominant_emotion": dominant_emotion,
            "emotions": emotions
        })

    except Exception as e:
        logger.error(f"Error in mock analyze_video_frame: {str(e)}")
        return jsonify({"error": str(e)}), 500


# --------------------------
# Main
# --------------------------
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)

