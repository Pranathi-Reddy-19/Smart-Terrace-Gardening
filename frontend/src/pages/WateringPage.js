// import React, { useState } from "react";
// import "./WateringPage.css";

// function WateringPage() {
//   const [plant, setPlant] = useState("");
//   const [soilStatus, setSoilStatus] = useState("");
//   const [recommendation, setRecommendation] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Simulated logic, replace with API call
//     let rec = "Water moderately.";
//     if (soilStatus === "Dry") rec = "Water generously.";
//     if (soilStatus === "Wet") rec = "No watering needed.";
//     setRecommendation(rec);
//   };

//   return (
//     <div className="module-card">
//       <h2>Watering Module</h2>
//       <form className="form-container" onSubmit={handleSubmit}>
//         <div>
//           <label>Plant Type:</label>
//           <input
//             type="text"
//             value={plant}
//             onChange={(e) => setPlant(e.target.value)}
//             placeholder="e.g., Basil"
//             required
//           />
//         </div>
//         <div>
//           <label>Soil Status:</label>
//           <select
//             value={soilStatus}
//             onChange={(e) => setSoilStatus(e.target.value)}
//             required
//           >
//             <option value="">Select</option>
//             <option value="Dry">Dry</option>
//             <option value="Moist">Moist</option>
//             <option value="Wet">Wet</option>
//           </select>
//         </div>
//         <button type="submit">Get Recommendation</button>
//       </form>
//       {recommendation && <div className="result-card">{recommendation}</div>}
//     </div>
//   );
// }

// export default WateringPage;


import React, { useState } from "react";
import { Droplets, Leaf, Sparkles, Sun, Cloud } from "lucide-react";

function WateringPage() {
  const [plant, setPlant] = useState("");
  const [soilStatus, setSoilStatus] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    if (!plant || !soilStatus) return;
    
    setIsSubmitting(true);
    
    setTimeout(() => {
      let rec = "Water moderately - your plant is in good condition.";
      if (soilStatus === "Dry") rec = "Water generously - the soil needs hydration!";
      if (soilStatus === "Wet") rec = "No watering needed - let the soil dry first.";
      setRecommendation(rec);
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-100 p-8 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-64 h-64 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-64 h-64 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12 animate-fade-in-down">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-400 to-teal-500 rounded-3xl mb-6 shadow-2xl transform hover:rotate-12 transition-transform duration-300">
            <Droplets className="w-10 h-10 text-white animate-pulse" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent mb-3">
            Smart Watering Assistant
          </h1>
          <p className="text-gray-600 text-lg flex items-center justify-center gap-2">
            <Leaf className="w-5 h-5 text-green-500" />
            Give your plants the perfect amount of care
            <Sparkles className="w-5 h-5 text-teal-500" />
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 mb-8 border border-white/50 animate-fade-in-up hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2">
          <div className="space-y-6">
            {/* Plant Type Input */}
            <div className="group">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Leaf className="w-5 h-5 text-green-500 group-hover:animate-bounce" />
                Plant Type
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={plant}
                  onChange={(e) => setPlant(e.target.value)}
                  placeholder="e.g., Basil, Tomato, Rose..."
                  className="w-full px-5 py-4 bg-gradient-to-r from-green-50 to-teal-50 border-2 border-green-200 rounded-2xl focus:border-green-400 focus:ring-4 focus:ring-green-200 outline-none transition-all duration-300 text-gray-800 placeholder-gray-400 hover:shadow-lg transform hover:scale-[1.02]"
                />
                <Sparkles className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-green-400 opacity-50" />
              </div>
            </div>

            {/* Soil Status Select */}
            <div className="group">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Sun className="w-5 h-5 text-amber-500 group-hover:animate-spin" />
                Soil Status
              </label>
              <div className="relative">
                <select
                  value={soilStatus}
                  onChange={(e) => setSoilStatus(e.target.value)}
                  className="w-full px-5 py-4 bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl focus:border-amber-400 focus:ring-4 focus:ring-amber-200 outline-none transition-all duration-300 text-gray-800 appearance-none cursor-pointer hover:shadow-lg transform hover:scale-[1.02]"
                >
                  <option value="">Select soil condition...</option>
                  <option value="Dry">🏜️ Dry - Needs water</option>
                  <option value="Moist">💧 Moist - Perfect</option>
                  <option value="Wet">🌊 Wet - Too much water</option>
                </select>
                <Cloud className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-400 opacity-50 pointer-events-none" />
              </div>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || !plant || !soilStatus}
              className="w-full bg-gradient-to-r from-green-500 via-teal-500 to-cyan-500 hover:from-green-600 hover:via-teal-600 hover:to-cyan-600 text-white font-bold py-5 px-8 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 group disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  <Droplets className="w-6 h-6 group-hover:animate-bounce" />
                  Get Smart Recommendation
                  <Sparkles className="w-6 h-6 group-hover:animate-pulse" />
                </>
              )}
            </button>
          </div>

          {/* Recommendation Result */}
          {recommendation && (
            <div className="mt-8 bg-gradient-to-r from-purple-100 via-pink-100 to-rose-100 rounded-2xl p-6 border-2 border-purple-200 shadow-xl animate-scale-in">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center animate-bounce-slow">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-purple-800 mb-2">💡 Your Recommendation</h3>
                  <p className="text-gray-700 text-lg leading-relaxed">{recommendation}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in-up animation-delay-300">
          <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-white/50">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl flex items-center justify-center mb-3">
              <Droplets className="w-5 h-5 text-white" />
            </div>
            <h4 className="font-semibold text-gray-800 mb-1">Smart Watering</h4>
            <p className="text-sm text-gray-600">AI-powered recommendations</p>
          </div>
          <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-white/50">
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-3">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <h4 className="font-semibold text-gray-800 mb-1">Plant Care</h4>
            <p className="text-sm text-gray-600">Personalized for each plant</p>
          </div>
          <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-white/50">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center mb-3">
              <Sun className="w-5 h-5 text-white" />
            </div>
            <h4 className="font-semibold text-gray-800 mb-1">Soil Monitor</h4>
            <p className="text-sm text-gray-600">Real-time condition tracking</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        @keyframes fade-in-down {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes scale-in {
          0% { opacity: 0; transform: scale(0.9); }
          100% { opacity: 1; transform: scale(1); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .animation-delay-300 {
          animation-delay: 300ms;
        }
        
        .animate-fade-in-down {
          animation: fade-in-down 0.6s ease-out;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out;
        }
        
        .animate-scale-in {
          animation: scale-in 0.4s ease-out;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default WateringPage;