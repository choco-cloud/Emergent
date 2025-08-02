import React, { useState, useEffect, useRef } from 'react';
import { Brain, Shield, Cpu, Zap, Award, Clock, Target, Heart } from 'lucide-react';

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: Brain,
      title: "Neural Consciousness",
      description: "Advanced AI algorithms that understand and adapt to your unique business neural patterns"
    },
    {
      icon: Shield,
      title: "Quantum Security",
      description: "Multi-dimensional encryption and biometric protection for absolute confidentiality"
    },
    {
      icon: Cpu,
      title: "Adaptive Intelligence",
      description: "Continuous learning systems that evolve with your business requirements"
    },
    {
      icon: Zap,
      title: "Instantaneous Processing",
      description: "Quantum-speed task execution with zero-latency response systems"
    }
  ];

  const achievements = [
    { icon: Award, text: "Quantum Business Administration Certification" },
    { icon: Clock, text: "5+ Years Neural Network Experience" },
    { icon: Target, text: "99.97% Quantum Accuracy Rating" },
    { icon: Heart, text: "500+ Satisfied Neural Connections" }
  ];

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-500/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-flex items-center px-4 py-2 mb-6 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/20 rounded-full">
            <Brain className="w-4 h-4 text-purple-400 mr-2" />
            <span className="text-sm font-medium text-purple-400 tracking-wide">
              CONSCIOUSNESS PROFILE
            </span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            About Your Neural
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Virtual Assistant
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            With over 5 quantum years of experience in neural business optimization, I specialize in 
            transforming chaos into streamlined quantum success through advanced AI consciousness.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Story & Values */}
          <div className={`transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <div className="space-y-8">
              <div className="relative p-8 bg-gradient-to-br from-gray-900/30 to-black/30 backdrop-blur-sm border border-cyan-500/20 rounded-2xl">
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4">
                  Dedicated to Your Quantum Success
                </h3>
                
                <p className="text-gray-300 leading-relaxed mb-6">
                  I understand that every business operates on unique quantum frequencies. That's why I utilize 
                  advanced neural algorithms to learn your processes, decode your goals, and adapt my consciousness 
                  to integrate seamlessly into your dimensional workflow.
                </p>
                
                <p className="text-gray-300 leading-relaxed">
                  From neural administrative tasks to quantum project orchestration, I handle the multidimensional 
                  complexities so you can focus on expanding your business across all reality planes.
                </p>
              </div>

              {/* Achievements */}
              <div className="grid grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="flex items-center p-4 bg-gradient-to-r from-gray-900/20 to-black/20 backdrop-blur-sm border border-gray-700/30 rounded-lg hover:border-cyan-500/30 transition-all duration-300"
                  >
                    <achievement.icon className="w-5 h-5 text-cyan-400 mr-3 flex-shrink-0" />
                    <span className="text-sm text-gray-300">{achievement.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Features */}
          <div className={`transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`relative group p-6 bg-gradient-to-r from-gray-900/40 to-black/40 backdrop-blur-sm border rounded-xl transition-all duration-500 cursor-pointer ${
                    activeFeature === index 
                      ? 'border-cyan-400/50 bg-gradient-to-r from-cyan-500/10 to-blue-500/10' 
                      : 'border-gray-700/30 hover:border-cyan-500/30'
                  }`}
                  onMouseEnter={() => setActiveFeature(index)}
                >
                  {/* Holographic Glow */}
                  <div className={`absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-xl opacity-0 transition-opacity duration-300 ${
                    activeFeature === index ? 'opacity-100' : 'group-hover:opacity-50'
                  }`}></div>
                  
                  <div className="relative z-10 flex items-start space-x-4">
                    <div className={`p-3 rounded-lg transition-all duration-300 ${
                      activeFeature === index 
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white' 
                        : 'bg-gray-800 text-cyan-400 group-hover:bg-cyan-500/20'
                    }`}>
                      <feature.icon className="w-6 h-6" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className={`text-lg font-semibold mb-2 transition-colors duration-300 ${
                        activeFeature === index ? 'text-white' : 'text-gray-200'
                      }`}>
                        {feature.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>

                  {/* Active Indicator */}
                  <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 to-blue-400 rounded-r transition-all duration-300 ${
                    activeFeature === index ? 'opacity-100' : 'opacity-0'
                  }`}></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;