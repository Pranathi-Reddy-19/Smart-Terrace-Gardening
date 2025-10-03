export const detectDisease = async (plant, leafImage) => {
  try {
    const formData = new FormData();
    formData.append("plant", plant);
    formData.append("leafImage", leafImage);

    const response = await fetch("http://localhost:5000/api/disease/detect", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error detecting disease:", error);
    return { disease: "Error", remedy: "Could not detect disease" };
  }
};
