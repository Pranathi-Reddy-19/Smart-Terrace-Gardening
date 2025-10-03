import React, { useState } from "react";
import { Droplets, Beaker, Bug, TrendingUp, Leaf, Sparkles, ChevronRight, Sun, Cloud, Wind } from "lucide-react";

function HomePage() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const modules = [
    {
      id: 1,
      title: "Watering Module",
      description: "Smart watering recommendations based on soil conditions and plant needs",
      icon: Droplets,
      gradient: "from-blue-500 via-cyan-500 to-teal-500",
      bgGradient: "from-blue-50 to-cyan-50",
      link: "/watering",
      emoji: "💧"
    },
    {
      id: 2,
      title: "Fertilizer Module",
      description: "Optimize plant nutrition with intelligent fertilizer schedules",
      icon: Beaker,
      gradient: "from-purple-500 via-pink-500 to-rose-500",
      bgGradient: "from-purple-50 to-pink-50",
      link: "/fertilizer",
      emoji: "🌱"
    },
    {
      id: 3,
      title: "Disease Detection",
      description: "Early detection and treatment suggestions for plant diseases",
      icon: Bug,
      gradient: "from-orange-500 via-red-500 to-pink-500",
      bgGradient: "from-orange-50 to-red-50",
      link: "/disease",
      emoji: "🔍"
    },
    {
      id: 4,
      title: "Growth Tracking",
      description: "Monitor and analyze your plants' growth progress over time",
      icon: TrendingUp,
      gradient: "from-green-500 via-emerald-500 to-teal-500",
      bgGradient: "from-green-50 to-emerald-50",
      link: "/growth",
      emoji: "📈"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-20 w-72 h-72 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-20 w-72 h-72 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/3 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        <div className="absolute bottom-20 right-1/4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-6000"></div>
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-20 right-10 animate-float">
        <Sun className="w-16 h-16 text-yellow-400 opacity-30" />
      </div>
      <div className="absolute bottom-40 left-10 animate-float animation-delay-2000">
        <Cloud className="w-20 h-20 text-blue-300 opacity-30" />
      </div>
      <div className="absolute top-1/2 right-20 animate-float animation-delay-4000">
        <Wind className="w-12 h-12 text-teal-300 opacity-30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        {/* Hero Section */}
        <div className="text-center mb-20 animate-fade-in-down">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-green-400 via-teal-400 to-cyan-500 rounded-full mb-8 shadow-2xl animate-pulse-slow">
            <Leaf className="w-12 h-12 text-white" />
          </div>
          
          <h1 className="text-6xl md:text-7xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-green-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Smart Terrace
            </span>
            <br />
            <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              Gardening Agent
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-4 max-w-2xl mx-auto font-medium">
            Manage your terrace plants intelligently with AI-powered insights
          </p>
          
          <div className="flex items-center justify-center gap-3 text-gray-500">
            <Sparkles className="w-5 h-5 text-yellow-500 animate-pulse" />
            <span className="text-lg">Your Personal Garden Assistant</span>
            <Sparkles className="w-5 h-5 text-yellow-500 animate-pulse" />
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 animate-fade-in-up">
          {modules.map((module, index) => {
            const Icon = module.icon;
            return (
              <a
                key={module.id}
                href={module.link}
                className="group relative"
                onMouseEnter={() => setHoveredCard(module.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border-2 border-white/50 transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl overflow-hidden ${
                  hoveredCard === module.id ? 'scale-[1.02]' : ''
                }`}>
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${module.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                  
                  {/* Content */}
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-6">
                      <div className={`w-16 h-16 bg-gradient-to-br ${module.gradient} rounded-2xl flex items-center justify-center shadow-lg transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-300`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <span className="text-4xl animate-bounce-slow">{module.emoji}</span>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-gray-900 transition-colors">
                      {module.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed group-hover:text-gray-700 transition-colors">
                      {module.description}
                    </p>
                    
                    <div className="flex items-center text-transparent bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text font-semibold group-hover:from-teal-600 group-hover:to-cyan-600 transition-all">
                      <span>Explore Module</span>
                      <ChevronRight className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform text-gray-700 group-hover:text-teal-600" />
                    </div>
                  </div>

                  {/* Shine Effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Stats/Features Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-in-up animation-delay-600">
          {[
            { number: "4", label: "Smart Modules", icon: Sparkles },
            { number: "24/7", label: "Monitoring", icon: Sun },
            { number: "AI", label: "Powered", icon: TrendingUp },
            { number: "∞", label: "Possibilities", icon: Leaf }
          ].map((stat, index) => {
            const StatIcon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white/60 backdrop-blur-lg rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-white/50"
              >
                <div className="flex justify-center mb-3">
                  <StatIcon className="w-8 h-8 text-teal-500" />
                </div>
                <div className="text-4xl font-black bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-sm font-semibold text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center animate-fade-in-up animation-delay-800">
          <div className="inline-block bg-gradient-to-r from-green-100 to-teal-100 rounded-full px-6 py-3 shadow-lg">
            <p className="text-gray-700 font-medium flex items-center gap-2">
              <Leaf className="w-5 h-5 text-green-600 animate-pulse" />
              Start growing smarter today
              <Sparkles className="w-5 h-5 text-teal-600 animate-pulse" />
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes fade-in-down {
          0% { opacity: 0; transform: translateY(-30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-fade-in-down {
          animation: fade-in-down 0.8s ease-out;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .animation-delay-6000 {
          animation-delay: 6s;
        }
        
        .animation-delay-600 {
          animation-delay: 600ms;
        }
        
        .animation-delay-800 {
          animation-delay: 800ms;
        }
      `}</style>
    </div>
  );
}

export default HomePage;