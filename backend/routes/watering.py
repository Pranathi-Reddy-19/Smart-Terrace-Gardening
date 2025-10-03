from flask import Blueprint, request, jsonify
import requests

bp = Blueprint("watering", __name__)

# Simulated plant database (can expand later)
PLANT_WATERING_REQUIREMENTS = {
    "Basil": {"dry_threshold": 30},   # just for example
    "Tomato": {"dry_threshold": 40},
    "Mint": {"dry_threshold": 25},
}

@bp.route("/recommendation", methods=["POST"])
def get_watering_recommendation():
    data = request.json
    plant = data.get("plant")
    soil_status = data.get("soilStatus")  # Dry, Moist, Wet
    city = data.get("city")  # optional for weather API

    # Example weather API call (OpenWeatherMap)
    # api_key = "YOUR_API_KEY"
    # url = f"http://api.openweathermap.org/data/2.5/weather?q={city}&appid={api_key}"
    # weather_response = requests.get(url).json()
    # temp = weather_response["main"]["temp"] - 273.15  # Kelvin → Celsius
    # rain = weather_response["weather"][0]["main"]

    # For now, we simulate recommendation based on soil status
    if soil_status == "Dry":
        recommendation = f"Water your {plant} today."
    else:
        recommendation = f"No watering needed for {plant} today."

    return jsonify({"recommendation": recommendation})
