
import sqlite3

from flask import Flask, jsonify, request
from backend.database import init_db, get_connection
from backend.scheme_matcher import (
    find_schemes,
    detect_category,
    match_schemes
)


# Create Flask application
app = Flask(__name__)


# Home API
@app.route("/")
def home():
    return jsonify({
        "project": "SchemeSaathi AI",
        "message": "Backend is running successfully!",
        "status": "success"
    })


# Health API
@app.route("/api/health")
def health():
    return jsonify({
        "status": "healthy",
        "service": "SchemeSaathi AI Backend"
    })


# Government Scheme Search API
@app.route("/api/schemes", methods=["GET"])
def get_schemes():

    category = request.args.get("category")
    state = request.args.get("state")

    results = find_schemes(category, state)

    return jsonify({
        "count": len(results),
        "schemes": results
    })


# Individual Government Scheme Details API
@app.route("/api/schemes/<int:scheme_id>", methods=["GET"])
def get_scheme_details(scheme_id):

    connection = get_connection()
    connection.row_factory = sqlite3.Row

    try:
        scheme = connection.execute(
            "SELECT * FROM schemes WHERE id = ?",
            (scheme_id,)
        ).fetchone()
    finally:
        connection.close()

    if scheme is None:
        return jsonify({
            "error": "Scheme not found"
        }), 404

    return jsonify(dict(scheme))


# Voice Search API
@app.route("/api/voice-search", methods=["POST"])
def voice_search():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "error": "Please provide valid JSON."
        }), 400

    user_text = data.get("text")

    if not isinstance(user_text, str) or not user_text.strip():
        return jsonify({
            "error": "Please provide voice text."
        }), 400

    language = data.get("language", "en-IN")

    user_text = user_text.strip()

    # Detect category
    category = detect_category(user_text)

    # Basic state detection
    state = None

    if any(word in user_text.lower() for word in [
        "maharashtra", "महाराष्ट्र"
    ]):
        state = "Maharashtra"

    # Find matching schemes
    results = find_schemes(category, state)

    return jsonify({
        "recognized_text": user_text,
        "language": language,
        "detected_category": category,
        "count": len(results),
        "schemes": results
    })


# Preliminary Scheme Matching API
@app.route("/api/match-schemes", methods=["POST"])
def api_match_schemes():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "error": "Please provide valid JSON."
        }), 400

    user_text = data.get("text")
    state = data.get("state")

    if not isinstance(user_text, str) or not user_text.strip():
        return jsonify({
            "error": "Please provide user text."
        }), 400

    user_text = user_text.strip()

    # Match schemes using category
    results = match_schemes(user_text, state)

    return jsonify({
        "recognized_text": user_text,
        "detected_category": detect_category(user_text),
        "count": len(results),
        "matches": results,
        "notice": "These are preliminary category-based matches, not official eligibility decisions."
    })


# Start application
if __name__ == "__main__":

    init_db()

    print("Database initialized successfully!")

    app.run(debug=True)
