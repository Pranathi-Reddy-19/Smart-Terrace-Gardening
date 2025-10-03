from flask import Blueprint, request, jsonify

bp = Blueprint("fertilizer", __name__)

# Simulated fertilizer database
FERTILIZER_DB = {
    "Basil": {
        "Seedling": "Use 1 tsp compost weekly",
        "Vegetative": "Use 2 tsp organic fertilizer weekly",
        "Flowering": "Use 1 tsp NPK 10:10:10 weekly",
        "Fruiting": "Use 2 tsp NPK 5:10:10 weekly"
    },
    "Tomato": {
        "Seedling": "Use 2 tsp compost weekly",
        "Vegetative": "Use 3 tsp NPK 10:10:10 weekly",
        "Flowering": "Use 5 tsp NPK 10:10:10 weekly",
        "Fruiting": "Use 5 tsp NPK 5:10:10 weekly"
    },
    "Mint": {
        "Seedling": "1 tsp compost weekly",
        "Vegetative": "2 tsp organic fertilizer weekly",
        "Flowering": "1 tsp NPK 10:10:10 weekly",
        "Fruiting": "2 tsp NPK 5:10:10 weekly"
    }
}

@bp.route("/recommendation", methods=["POST"])
def get_fertilizer_recommendation():
    data = request.json
    plant = data.get("plant")
    growth_stage = data.get("growthStage")

    if plant in FERTILIZER_DB and growth_stage in FERTILIZER_DB[plant]:
        recommendation = FERTILIZER_DB[plant][growth_stage]
    else:
        recommendation = "No recommendation available for this plant/stage."

    return jsonify({"recommendation": recommendation})
