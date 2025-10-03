import React, { useState } from "react";
import { TrendingUp, Camera, Calendar, BarChart3, Leaf, Sparkles, Upload, ChevronRight } from "lucide-react";

function GrowthPage() {
  const [plant, setPlant] = useState("");
  const [plantImage, setPlantImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [result, setResult] = useState(null);
  const [isTracking, setIsTracking] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPlantImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (!plant || !plantImage) return;
    
    setIsTracking(true);
    
    setTimeout(() => {
      setResult({
        plant: plant,
        latest_growth: 60,
        history: [
          { date: "2025-10-01", growth: 30 },
          { date: "2025-10-08", growth: 45 },
          { date: "2025-10-15", growth: 60 }
        ]
      });
      setIsTracking(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-8 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-64 h-64 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-64 h-64 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12 animate-fade-in-down">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-3xl mb-6 shadow-2xl transform hover:rotate-12 transition-transform duration-300">
            <TrendingUp className="w-10 h-10 text-white animate-pulse" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent mb-3">
            Growth Tracking Module
          </h1>
          <p className="text-gray-600 text-lg flex items-center justify-center gap-2">
            <BarChart3 className="w-5 h-5 text-green-500" />
            Monitor your plant's development over time
            <Sparkles className="w-5 h-5 text-emerald-500" />
          </p>
        </div>

        {/* Main Input Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 mb-8 border border-white/50 animate-fade-in-up hover:shadow-3xl transition-all duration-500">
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
                  placeholder="e.g., Tomato, Basil, Rose..."
                  className="w-full px-5 py-4 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl focus:border-green-400 focus:ring-4 focus:ring-green-200 outline-none transition-all duration-300 text-gray-800 placeholder-gray-400 hover:shadow-lg transform hover:scale-[1.02]"
                />
                <Sparkles className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-green-400 opacity-50" />
              </div>
            </div>

            {/* Image Upload Section */}
            <div className="group">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Camera className="w-5 h-5 text-emerald-500 group-hover:animate-pulse" />
                Upload Plant Image
              </label>
              
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="plant-image-upload"
                />
                <label
                  htmlFor="plant-image-upload"
                  className="flex flex-col items-center justify-center w-full h-48 bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-dashed border-emerald-300 rounded-2xl cursor-pointer hover:border-emerald-400 hover:bg-gradient-to-br hover:from-emerald-100 hover:to-teal-100 transition-all duration-300 group/upload"
                >
                  {imagePreview ? (
                    <div className="relative w-full h-full p-2">
                      <img
                        src={imagePreview}
                        alt="Plant preview"
                        className="w-full h-full object-cover rounded-xl"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/upload:opacity-100 transition-opacity duration-300 rounded-xl flex items-center justify-center">
                        <p className="text-white font-semibold">Change Image</p>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center p-6">
                      <Upload className="w-12 h-12 text-emerald-400 mx-auto mb-3 group-hover/upload:animate-bounce" />
                      <p className="text-gray-600 font-medium mb-1">Click to upload plant image</p>
                      <p className="text-gray-400 text-sm">PNG, JPG up to 10MB</p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={isTracking || !plant || !plantImage}
              className="w-full bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 hover:from-green-600 hover:via-emerald-600 hover:to-teal-600 text-white font-bold py-5 px-8 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 group disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isTracking ? (
                <>
                  <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                  Analyzing Growth...
                </>
              ) : (
                <>
                  <TrendingUp className="w-6 h-6 group-hover:animate-bounce" />
                  Track Plant Growth
                  <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results Section */}
        {result && (
          <div className="space-y-6 animate-scale-in">
            {/* Summary Card */}
            <div className="bg-gradient-to-br from-white/90 to-green-50/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">{result.plant}</h3>
                  <p className="text-gray-600">Growth Analysis Complete</p>
                </div>
              </div>

              {/* Growth Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-gray-700">Current Growth</span>
                  <span className="text-2xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    {result.latest_growth}%
                  </span>
                </div>
                <div className="h-4 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                  <div
                    className="h-full bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500 rounded-full transition-all duration-1000 ease-out shadow-lg"
                    style={{ width: `${result.latest_growth}%` }}
                  ></div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center">
                  <TrendingUp className="w-6 h-6 text-green-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-800">{result.history.length}</p>
                  <p className="text-xs text-gray-600">Records</p>
                </div>
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center">
                  <BarChart3 className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-800">+{result.latest_growth - result.history[0].growth}%</p>
                  <p className="text-xs text-gray-600">Total Growth</p>
                </div>
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center">
                  <Sparkles className="w-6 h-6 text-teal-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-800">Healthy</p>
                  <p className="text-xs text-gray-600">Status</p>
                </div>
              </div>
            </div>

            {/* History Timeline Card */}
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/50">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-6 h-6 text-emerald-500" />
                <h3 className="text-xl font-bold text-gray-800">Growth History</h3>
              </div>

              <div className="space-y-4">
                {result.history.map((record, index) => (
                  <div
                    key={index}
                    className="relative pl-8 pb-6 last:pb-0 animate-slide-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Timeline Line */}
                    {index !== result.history.length - 1 && (
                      <div className="absolute left-2 top-8 w-0.5 h-full bg-gradient-to-b from-green-300 to-emerald-300"></div>
                    )}
                    
                    {/* Timeline Dot */}
                    <div className="absolute left-0 top-2 w-5 h-5 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full border-4 border-white shadow-lg"></div>
                    
                    {/* Content */}
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm text-gray-600 font-medium mb-1">{record.date}</p>
                          <div className="flex items-center gap-2">
                            <div className="h-2 bg-gray-200 rounded-full w-32 overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full"
                                style={{ width: `${record.growth}%` }}
                              ></div>
                            </div>
                            <span className="text-lg font-bold text-emerald-600">{record.growth}%</span>
                          </div>
                        </div>
                        <TrendingUp className="w-5 h-5 text-green-500" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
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
          0% { opacity: 0; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        
        @keyframes slide-in {
          0% { opacity: 0; transform: translateX(-20px); }
          100% { opacity: 1; transform: translateX(0); }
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
        
        .animate-fade-in-down {
          animation: fade-in-down 0.6s ease-out;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out;
        }
        
        .animate-scale-in {
          animation: scale-in 0.5s ease-out;
        }
        
        .animate-slide-in {
          animation: slide-in 0.4s ease-out;
        }
      `}</style>
    </div>
  );
}

export default GrowthPage;