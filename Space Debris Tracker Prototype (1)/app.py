from flask import Flask, jsonify, send_from_directory
import os

app = Flask(__name__)

# Dummy example data (your AI agent will update this later)
latest_detection = {
    "object": "debris",
    "speed": "15 px/sec",
    "altitude": "Low",
    "image": "detected_001.jpg"
}

@app.route('/')
def home():
    return "✅ Flask backend is running for Space Debris Tracker!"

@app.route('/data')
def get_data():
    return jsonify(latest_detection)

@app.route('/<path:filename>')
def serve_file(filename):
    return send_from_directory(os.getcwd(), filename)  # serve saved images
