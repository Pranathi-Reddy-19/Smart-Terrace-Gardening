import React, { useState } from "react";
import { Bug, Camera, Leaf, Upload, Sparkles, ChevronRight, Shield, AlertTriangle, CheckCircle, Droplet } from "lucide-react";

function DiseasePage() {
  const [plant, setPlant] = useState("");
  const [leafImage, setLeafImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [result, setResult] = useState(null);
  const [isDetecting, setIsDetecting] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLeafImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (!plant || !leafImage) return;
    
    setIsDetecting(true);
    
    setTimeout(() => {
      setResult({
        disease: "Powdery Mildew",
        severity: "Moderate",
        remedy: "Spray neem extract twice a week.",
        confidence: 87,
        prevention: [
          "Ensure proper air circulation",
          "Avoid overhead watering",
          "Remove infected leaves promptly"
        ]
      });
      setIsDetecting(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 p-8 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-64 h-64 bg-red-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-64 h-64 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12 animate-fade-in-down">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-3xl mb-6 shadow-2xl transform hover:rotate-12 transition-transform duration-300">
            <Bug className="w-10 h-10 text-white animate-pulse" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent mb-3">
            Disease Detection Module
          </h1>
          <p className="text-gray-600 text-lg flex items-center justify-center gap-2">
            <Shield className="w-5 h-5 text-orange-500" />
            AI-powered plant health diagnosis
            <Sparkles className="w-5 h-5 text-red-500" />
          </p>
        </div>

        {/* Main Input Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 mb-8 border border-white/50 animate-fade-in-up hover:shadow-3xl transition-all duration-500">
          <div className="space-y-6">
            {/* Plant Type Input */}
            <div className="group">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Leaf className="w-5 h-5 text-orange-500 group-hover:animate-bounce" />
                Plant Type
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={plant}
                  onChange={(e) => setPlant(e.target.value)}
                  placeholder="e.g., Mint, Tomato, Rose..."
                  className="w-full px-5 py-4 bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-200 rounded-2xl focus:border-orange-400 focus:ring-4 focus:ring-orange-200 outline-none transition-all duration-300 text-gray-800 placeholder-gray-400 hover:shadow-lg transform hover:scale-[1.02]"
                />
                <Sparkles className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-400 opacity-50" />
              </div>
            </div>

            {/* Image Upload Section */}
            <div className="group">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Camera className="w-5 h-5 text-red-500 group-hover:animate-pulse" />
                Upload Leaf Image for Analysis
              </label>
              
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="leaf-image-upload"
                />
                <label
                  htmlFor="leaf-image-upload"
                  className="flex flex-col items-center justify-center w-full h-56 bg-gradient-to-br from-red-50 to-pink-50 border-2 border-dashed border-red-300 rounded-2xl cursor-pointer hover:border-red-400 hover:bg-gradient-to-br hover:from-red-100 hover:to-pink-100 transition-all duration-300 group/upload relative overflow-hidden"
                >
                  {imagePreview ? (
                    <div className="relative w-full h-full p-2">
                      <img
                        src={imagePreview}
                        alt="Leaf preview"
                        className="w-full h-full object-cover rounded-xl"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/upload:opacity-100 transition-opacity duration-300 rounded-xl flex flex-col items-center justify-center gap-2">
                        <Camera className="w-8 h-8 text-white" />
                        <p className="text-white font-semibold">Change Image</p>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center p-6">
                      <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover/upload:scale-110 transition-transform duration-300">
                        <Upload className="w-10 h-10 text-white group-hover/upload:animate-bounce" />
                      </div>
                      <p className="text-gray-700 font-semibold mb-2 text-lg">Click to upload leaf image</p>
                      <p className="text-gray-500 text-sm">PNG, JPG up to 10MB</p>
                      <p className="text-gray-400 text-xs mt-2">For best results, capture clear images in good lighting</p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={isDetecting || !plant || !leafImage}
              className="w-full bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 hover:from-orange-600 hover:via-red-600 hover:to-pink-600 text-white font-bold py-5 px-8 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 group disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isDetecting ? (
                <>
                  <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                  Analyzing Plant Health...
                </>
              ) : (
                <>
                  <Bug className="w-6 h-6 group-hover:animate-bounce" />
                  Detect Disease
                  <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results Section */}
        {result && (
          <div className="space-y-6 animate-scale-in">
            {/* Main Diagnosis Card */}
            <div className="bg-gradient-to-br from-white/90 to-orange-50/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border-2 border-orange-200">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-red-400 to-pink-500 rounded-2xl flex items-center justify-center animate-bounce-slow shadow-lg">
                  <AlertTriangle className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">🔍 Diagnosis Complete</h3>
                  <p className="text-gray-600">Analysis for {plant}</p>
                </div>
                <div className="text-right">
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full px-4 py-2 border-2 border-green-300">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-semibold text-green-700">{result.confidence}% Confidence</span>
                  </div>
                </div>
              </div>

              {/* Disease Info */}
              <div className="bg-gradient-to-r from-red-100 to-pink-100 rounded-2xl p-6 mb-6 border-2 border-red-200">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-600 mb-1">Detected Disease</p>
                    <h4 className="text-3xl font-black text-red-700 mb-3">{result.disease}</h4>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-600">Severity:</span>
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                        result.severity === 'Moderate' 
                          ? 'bg-amber-200 text-amber-800' 
                          : 'bg-red-200 text-red-800'
                      }`}>
                        {result.severity}
                      </span>
                    </div>
                  </div>
                  <Bug className="w-16 h-16 text-red-400 opacity-20" />
                </div>
              </div>

              {/* Remedy Section */}
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 mb-6 border-2 border-blue-200">
                <div className="flex items-start gap-3 mb-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl flex items-center justify-center">
                    <Droplet className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h5 className="text-lg font-bold text-gray-800 mb-2">💊 Recommended Treatment</h5>
                    <p className="text-gray-700 text-lg leading-relaxed">{result.remedy}</p>
                  </div>
                </div>
              </div>

              {/* Prevention Tips */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h5 className="text-lg font-bold text-gray-800 mb-3">🛡️ Prevention Tips</h5>
                    <ul className="space-y-2">
                      {result.prevention.map((tip, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-5 shadow-lg border border-orange-200 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <AlertTriangle className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-1">Status</p>
                <p className="text-lg font-bold text-orange-600">Detected</p>
              </div>
              <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-5 shadow-lg border border-red-200 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <Bug className="w-8 h-8 text-red-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-1">Disease</p>
                <p className="text-lg font-bold text-red-600">Active</p>
              </div>
              <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-5 shadow-lg border border-green-200 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <Shield className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-1">Treatment</p>
                <p className="text-lg font-bold text-green-600">Available</p>
              </div>
            </div>
          </div>
        )}

        {/* Info Banner */}
        {!result && (
          <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-2xl p-6 shadow-lg animate-fade-in-up animation-delay-300">
            <div className="flex items-center justify-center gap-3 text-orange-800">
              <Camera className="w-6 h-6" />
              <p className="font-semibold">Upload a clear image of affected leaves for accurate diagnosis</p>
              <Sparkles className="w-6 h-6" />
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
          animation: scale-in 0.5s ease-out;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default DiseasePage;