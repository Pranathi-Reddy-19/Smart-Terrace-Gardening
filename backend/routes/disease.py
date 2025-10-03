from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
import os

bp = Blueprint("disease", __name__)

UPLOAD_FOLDER = "data/plant_images"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Simulated disease database
DISEASE_DB = {
    "Basil": {
        "Powdery Mildew": "Spray neem extract twice a week.",
        "Leaf Spot": "Remove infected leaves and apply copper fungicide."
    },
    "Tomato": {
        "Blight": "Use fungicide and avoid overhead watering.",
        "Leaf Curl": "Remove affected leaves and use insecticidal soap."
    },
    "Mint": {
        "Rust": "Remove infected leaves and maintain airflow.",
        "Aphid Attack": "Spray neem oil or insecticidal soap."
    }
}

@bp.route("/detect", methods=["POST"])
def detect_disease():
    plant = request.form.get("plant")
    file = request.files.get("leafImage")

    if not plant or not file:
        return jsonify({"error": "Plant type and image are required"}), 400

    # Save uploaded image
    filename = secure_filename(file.filename)
    filepath = os.path.join(UPLOAD_FOLDER, filename)
    file.save(filepath)

    # Simulate AI model detection
    # Replace with actual model inference later
    if plant in DISEASE_DB:
        disease_name = list(DISEASE_DB[plant].keys())[0]  # pick first disease for simulation
        remedy = DISEASE_DB[plant][disease_name]
    else:
        disease_name = "Unknown"
        remedy = "No remedy available."

    return jsonify({
        "disease": disease_name,
        "remedy": remedy
    })
