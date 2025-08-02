import React, { useState, useEffect } from 'react';
import { ArrowRight, Zap, Star, Clock, Users } from 'lucide-react';
import { stats } from '../mock';

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Holographic Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Main Hero Content */}
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Quantum Badge */}
          <div className="inline-flex items-center px-6 py-3 mb-8 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-full backdrop-blur-sm">
            <Zap className="w-4 h-4 text-cyan-400 mr-2" />
            <span className="text-sm font-medium text-cyan-400 tracking-wide">
              QUANTUM VA • NEURAL ENHANCED • 2070 TECH
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent leading-tight">
            Your Success,
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Quantum Enhanced
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Advanced neural virtual assistant services that transcend traditional productivity barriers, 
            powered by <span className="text-cyan-400 font-semibold">quantum algorithms</span> and 
            <span className="text-blue-400 font-semibold"> AI consciousness</span>.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <button
              onClick={scrollToServices}
              className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg overflow-hidden transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center space-x-2">
                <span>Initiate Quantum Enhancement</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </button>

            <button className="group px-8 py-4 border border-cyan-500/50 text-cyan-400 font-semibold rounded-lg hover:bg-cyan-500/10 transition-all duration-300">
              <div className="flex items-center space-x-2">
                <span>Explore Neural Services</span>
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
              </div>
            </button>
          </div>

          {/* Quantum Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`relative group transition-all duration-700 ${
                  currentIndex === index ? 'scale-110' : 'scale-100'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative p-6 bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl hover:border-cyan-400/40 transition-all duration-300">
                  {/* Holographic Glow */}
                  <div className={`absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                    currentIndex === index ? 'opacity-50' : ''
                  }`}></div>
                  
                  <div className="relative z-10">
                    <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                      {stat.value}
                    </div>
                    <div className="text-cyan-400 font-medium text-sm mb-1">
                      {stat.label}
                    </div>
                    <div className="text-gray-400 text-xs">
                      {stat.description}
                    </div>
                  </div>

                  {/* Neural Pulse Effect */}
                  <div className={`absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl opacity-0 ${
                    currentIndex === index ? 'opacity-20 animate-pulse' : ''
                  } transition-opacity duration-300`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Icons */}
        <div className="absolute inset-0 pointer-events-none">
          <Star className="absolute top-1/4 left-1/6 w-4 h-4 text-cyan-400/40 animate-pulse" style={{ animationDelay: '0s' }} />
          <Clock className="absolute top-1/3 right-1/5 w-5 h-5 text-blue-400/40 animate-pulse" style={{ animationDelay: '1s' }} />
          <Users className="absolute bottom-1/3 left-1/5 w-4 h-4 text-purple-400/40 animate-pulse" style={{ animationDelay: '2s' }} />
          <Zap className="absolute bottom-1/4 right-1/6 w-6 h-6 text-cyan-400/40 animate-pulse" style={{ animationDelay: '1.5s' }} />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center space-y-2 text-cyan-400/60">
          <span className="text-xs font-medium tracking-wide">SCROLL TO EXPLORE</span>
          <div className="w-6 h-10 border-2 border-cyan-400/40 rounded-full p-1">
            <div className="w-1 h-3 bg-cyan-400/60 rounded-full animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;