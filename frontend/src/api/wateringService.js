// src/api/wateringService.js
export const getWateringRecommendation = async (plant, soilStatus, city) => {
  try {
    const response = await fetch("http://localhost:5000/api/watering/recommendation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plant, soilStatus, city }),
    });

    const data = await response.json();
    return data.recommendation;
  } catch (error) {
    console.error("Error fetching watering recommendation:", error);
    return "Error: Could not fetch recommendation.";
  }
};
