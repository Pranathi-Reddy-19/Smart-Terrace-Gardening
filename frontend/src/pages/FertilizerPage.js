import React, { useState } from "react";
import { Beaker, Leaf, Sprout, Flower, Apple, Sparkles, ChevronRight, Droplet } from "lucide-react";

function FertilizerPage() {
  const [plant, setPlant] = useState("");
  const [growthStage, setGrowthStage] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const growthStages = [
    { value: "Seedling", label: "🌱 Seedling", icon: Sprout, color: "from-lime-400 to-green-500" },
    { value: "Vegetative", label: "🌿 Vegetative", icon: Leaf, color: "from-green-400 to-emerald-500" },
    { value: "Flowering", label: "🌸 Flowering", icon: Flower, color: "from-pink-400 to-rose-500" },
    { value: "Fruiting", label: "🍎 Fruiting", icon: Apple, color: "from-orange-400 to-red-500" }
  ];

  const handleSubmit = () => {
    if (!plant || !growthStage) return;
    
    setIsAnalyzing(true);
    
    setTimeout(() => {
      let rec = "Use 1 tsp compost weekly.";
      if (growthStage === "Vegetative") rec = "Use 2 tsp organic fertilizer weekly.";
      if (growthStage === "Flowering") rec = "Use 1 tsp NPK 10:10:10 weekly.";
      if (growthStage === "Fruiting") rec = "Use 2 tsp NPK 5:10:10 weekly.";
      setRecommendation(rec);
      setIsAnalyzing(false);
    }, 1000);
  };

  const getStageInfo = () => {
    const stage = growthStages.find(s => s.value === growthStage);
    return stage || null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 p-8 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-64 h-64 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-64 h-64 bg-rose-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12 animate-fade-in-down">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-500 rounded-3xl mb-6 shadow-2xl transform hover:rotate-12 transition-transform duration-300">
            <Beaker className="w-10 h-10 text-white animate-pulse" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 bg-clip-text text-transparent mb-3">
            Fertilizer Module
          </h1>
          <p className="text-gray-600 text-lg flex items-center justify-center gap-2">
            <Droplet className="w-5 h-5 text-purple-500" />
            Optimize nutrition for every growth stage
            <Sparkles className="w-5 h-5 text-pink-500" />
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 mb-8 border border-white/50 animate-fade-in-up hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2">
          <div className="space-y-6">
            {/* Plant Type Input */}
            <div className="group">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Leaf className="w-5 h-5 text-purple-500 group-hover:animate-bounce" />
                Plant Type
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={plant}
                  onChange={(e) => setPlant(e.target.value)}
                  placeholder="e.g., Tomato, Basil, Pepper..."
                  className="w-full px-5 py-4 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-2xl focus:border-purple-400 focus:ring-4 focus:ring-purple-200 outline-none transition-all duration-300 text-gray-800 placeholder-gray-400 hover:shadow-lg transform hover:scale-[1.02]"
                />
                <Sparkles className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400 opacity-50" />
              </div>
            </div>

            {/* Growth Stage Selection - Card Style */}
            <div className="group">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                <Sprout className="w-5 h-5 text-pink-500 group-hover:animate-bounce" />
                Growth Stage
              </label>
              
              <div className="grid grid-cols-2 gap-4">
                {growthStages.map((stage) => {
                  const StageIcon = stage.icon;
                  return (
                    <button
                      key={stage.value}
                      type="button"
                      onClick={() => setGrowthStage(stage.value)}
                      className={`relative p-5 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 ${
                        growthStage === stage.value
                          ? 'border-purple-400 shadow-xl bg-gradient-to-br from-purple-50 to-pink-50 scale-105'
                          : 'border-gray-200 hover:border-purple-300 bg-white/50 hover:shadow-lg'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 bg-gradient-to-br ${stage.color} rounded-xl flex items-center justify-center shadow-lg transform transition-transform duration-300 ${
                          growthStage === stage.value ? 'rotate-12' : ''
                        }`}>
                          <StageIcon className="w-6 h-6 text-white" />
                        </div>
                        <div className="text-left">
                          <p className="font-semibold text-gray-800 text-sm">{stage.label}</p>
                          <p className="text-xs text-gray-500">{stage.value}</p>
                        </div>
                      </div>
                      {growthStage === stage.value && (
                        <div className="absolute top-2 right-2">
                          <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                          </div>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={isAnalyzing || !plant || !growthStage}
              className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 hover:from-purple-600 hover:via-pink-600 hover:to-rose-600 text-white font-bold py-5 px-8 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 group disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                  Analyzing Nutrients...
                </>
              ) : (
                <>
                  <Beaker className="w-6 h-6 group-hover:animate-bounce" />
                  Get Fertilizer Recommendation
                  <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Recommendation Result */}
        {recommendation && (
          <div className="animate-scale-in">
            <div className="bg-gradient-to-br from-white/90 to-purple-50/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border-2 border-purple-200">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center animate-bounce-slow shadow-lg">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">🌿 Your Recommendation</h3>
                  <p className="text-gray-600">Optimized for {plant} at {growthStage} stage</p>
                </div>
              </div>

              {/* Main Recommendation */}
              <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 mb-6">
                <p className="text-xl text-gray-800 leading-relaxed font-medium">{recommendation}</p>
              </div>

              {/* Additional Info Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-purple-200">
                  <div className="flex items-center gap-2 mb-2">
                    {getStageInfo() && React.createElement(getStageInfo().icon, { 
                      className: "w-5 h-5 text-purple-500" 
                    })}
                    <p className="text-sm font-semibold text-gray-700">Growth Stage</p>
                  </div>
                  <p className="text-lg font-bold text-purple-600">{growthStage}</p>
                </div>
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-pink-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Droplet className="w-5 h-5 text-pink-500" />
                    <p className="text-sm font-semibold text-gray-700">Application</p>
                  </div>
                  <p className="text-lg font-bold text-pink-600">Weekly</p>
                </div>
              </div>

              {/* Tips Section */}
              <div className="mt-6 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-5 border-2 border-amber-200">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center">
                    <span className="text-lg">💡</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 mb-1">Pro Tips</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Apply fertilizer in the morning or evening</li>
                      <li>• Water plants before and after fertilizing</li>
                      <li>• Avoid over-fertilization to prevent nutrient burn</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Info Banner */}
        <div className="mt-8 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 shadow-lg animate-fade-in-up animation-delay-300">
          <div className="flex items-center justify-center gap-3 text-purple-800">
            <Beaker className="w-6 h-6" />
            <p className="font-semibold">Smart fertilization for healthier, more productive plants</p>
            <Sparkles className="w-6 h-6" />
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

export default FertilizerPage;