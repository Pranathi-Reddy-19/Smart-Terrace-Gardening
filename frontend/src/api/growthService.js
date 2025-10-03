export const trackGrowth = async (plant, plantImage) => {
  try {
    const formData = new FormData();
    formData.append("plant", plant);
    formData.append("plantImage", plantImage);

    const response = await fetch("http://localhost:5000/api/growth/track", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error tracking growth:", error);
    return { plant: "Error", latest_growth: 0, history: [] };
  }
};
