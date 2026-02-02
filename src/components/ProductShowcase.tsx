'use client'

import { useState, useEffect } from 'react'

export default function ProductShowcase() {
  const [currentFeature, setCurrentFeature] = useState(0)
  
  const features = [
    {
      title: "4K HDR Recording",
      description: "Capture stunning cinematic quality with professional-grade sensors",
      icon: "📹",
      gradient: "from-red-400 to-pink-600",
      details: "60fps, 10-bit color depth, Dual native ISO"
    },
    {
      title: "AI Auto-Focus",
      description: "Intelligent subject tracking with 693 phase-detection points",
      icon: "🎯",
      gradient: "from-blue-400 to-indigo-600",
      details: "Eye AF, Animal AF, Vehicle tracking"
    },
    {
      title: "Low Light Master",
      description: "Exceptional performance in challenging lighting conditions",
      icon: "🌙",
      gradient: "from-purple-400 to-pink-600",
      details: "ISO 51,200, 5-axis stabilization"
    },
    {
      title: "Pro Connectivity",
      description: "Seamless workflow with wireless transfer and live streaming",
      icon: "📡",
      gradient: "from-green-400 to-teal-600",
      details: "5G WiFi, Bluetooth 5.0, USB-C 4.0"
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full max-w-4xl mx-auto mt-16 mb-16">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-100/20 via-purple-100/20 to-pink-100/20 rounded-3xl blur-xl animate-pulse-slow" />
      
      {/* Main Product Card */}
      <div className="relative bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 p-8">
          {/* Left Side - Camera Display */}
          <div className="flex flex-col justify-center">
            <div className="relative h-64 flex items-center justify-center">
              {/* Floating Elements */}
              <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-red-400 to-pink-600 rounded-2xl opacity-20 animate-float" style={{ animationDelay: '0s' }} />
              <div className="absolute top-8 right-0 w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-xl opacity-20 animate-float" style={{ animationDelay: '0.5s' }} />
              <div className="absolute bottom-0 left-8 w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-600 rounded-2xl opacity-20 animate-float" style={{ animationDelay: '1s' }} />
              
              {/* Central Camera Icon */}
              <div className="relative z-10">
                <div className={`w-32 h-32 bg-gradient-to-br ${features[currentFeature].gradient} rounded-3xl flex items-center justify-center shadow-xl transform transition-all duration-500 hover:scale-110 hover:rotate-3`}>
                  <span className="text-5xl">{features[currentFeature].icon}</span>
                </div>
                {/* Camera Lens Effect */}
                <div className="absolute inset-0 w-32 h-32 rounded-3xl border-4 border-white/20 animate-pulse-slow" />
              </div>
            </div>
            
            {/* Feature Indicators */}
            <div className="flex justify-center space-x-2 mt-6">
              {features.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentFeature(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentFeature 
                      ? 'bg-primary-600 w-8' 
                      : 'bg-neutral-300 hover:bg-neutral-400'
                  }`}
                />
              ))}
            </div>
          </div>
          
          {/* Right Side - Feature Details */}
          <div className="flex flex-col justify-center space-y-6">
            <div className="animate-slide-up">
              <h3 className="text-3xl font-bold text-neutral-900 mb-2">
                {features[currentFeature].title}
              </h3>
              <p className="text-lg text-neutral-600 mb-2">
                {features[currentFeature].description}
              </p>
              <div className="inline-flex items-center space-x-2 text-sm text-primary-600 font-medium">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>{features[currentFeature].details}</span>
              </div>
            </div>
            
            {/* Feature List */}
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 cursor-pointer ${
                    index === currentFeature 
                      ? 'bg-primary-50 border border-primary-200 transform scale-105' 
                      : 'hover:bg-neutral-50'
                  }`}
                  onClick={() => setCurrentFeature(index)}
                >
                  <div className={`w-10 h-10 bg-gradient-to-br ${feature.gradient} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <span className="text-lg">{feature.icon}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-neutral-900">{feature.title}</h4>
                    <p className="text-sm text-neutral-600">{feature.description}</p>
                    <p className="text-xs text-primary-600 mt-1">{feature.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating Action Elements */}
      <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full animate-bounce-gentle" />
      <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full animate-bounce-gentle" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 -left-2 w-4 h-4 bg-gradient-to-br from-purple-400 to-pink-600 rounded-full animate-bounce-gentle" style={{ animationDelay: '2s' }} />
    </div>
  )
}
