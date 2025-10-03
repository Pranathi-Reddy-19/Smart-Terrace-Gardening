export const getFertilizerRecommendation = async (plant, growthStage) => {
  try {
    const response = await fetch("http://localhost:5000/api/fertilizer/recommendation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plant, growthStage }),
    });

    const data = await response.json();
    return data.recommendation;
  } catch (error) {
    console.error("Error fetching fertilizer recommendation:", error);
    return "Error: Could not fetch recommendation.";
  }
};
