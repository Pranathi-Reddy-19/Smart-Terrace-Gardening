import React, { useState } from "react";
import { detectDisease } from "../api/diseaseService";

function DiseasePage() {
  const [plant, setPlant] = useState("");
  const [leafImage, setLeafImage] = useState(null);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!leafImage) return alert("Please upload a leaf image.");

    const data = await detectDisease(plant, leafImage);
    setResult(data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Disease Detection Module</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Plant Type: </label>
          <input
            type="text"
            value={plant}
            onChange={(e) => setPlant(e.target.value)}
            placeholder="e.g., Basil"
            required
          />
        </div>
        <div>
          <label>Upload Leaf Image: </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setLeafImage(e.target.files[0])}
            required
          />
        </div>
        <button type="submit">Detect Disease</button>
      </form>

      {result && (
        <div style={{ marginTop: "20px", fontWeight: "bold" }}>
          <p>Disease: {result.disease}</p>
          <p>Remedy: {result.remedy}</p>
        </div>
      )}
    </div>
  );
}

export default DiseasePage;
