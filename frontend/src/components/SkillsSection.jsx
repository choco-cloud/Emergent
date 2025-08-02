import React, { useState, useEffect, useRef } from 'react';
import { Cpu, Zap, Brain, Code, Database, Shield } from 'lucide-react';
import { skills } from '../mock';

const SkillsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedBars, setAnimatedBars] = useState(new Set());
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate skill bars with staggered delay
          skills.forEach((category, categoryIndex) => {
            category.items.forEach((_, itemIndex) => {
              setTimeout(() => {
                setAnimatedBars(prev => new Set([...prev, `${categoryIndex}-${itemIndex}`]));
              }, (categoryIndex * 200) + (itemIndex * 100));
            });
          });
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categoryIcons = [
    { icon: Brain, color: 'from-cyan-400 to-blue-500' },
    { icon: Zap, color: 'from-purple-400 to-pink-500' },
    { icon: Cpu, color: 'from-green-400 to-teal-500' }
  ];

  const tools = [
    { name: 'Neural Office Suite', icon: Code, level: 99 },
    { name: 'Quantum Workspace', icon: Database, level: 97 },
    { name: 'AI Slack Integration', icon: Zap, level: 95 },
    { name: 'Holographic Trello', icon: Brain, level: 93 },
    { name: 'Neural Asana', icon: Cpu, level: 91 },
    { name: 'Quantum Salesforce', icon: Shield, level: 89 },
    { name: 'AI HubSpot', icon: Code, level: 94 },
    { name: 'Telepathic Zoom', icon: Database, level: 96 },
    { name: 'Neural Canva', icon: Zap, level: 88 },
    { name: 'Quantum WordPress', icon: Brain, level: 92 },
    { name: 'AI Mailchimp', icon: Cpu, level: 90 },
    { name: 'Holographic QuickBooks', icon: Shield, level: 87 }
  ];

  return (
    <section 
      id="skills" 
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-green-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-gradient-to-tl from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-flex items-center px-4 py-2 mb-6 bg-gradient-to-r from-green-500/10 to-purple-500/10 border border-green-500/20 rounded-full">
            <Brain className="w-4 h-4 text-green-400 mr-2" />
            <span className="text-sm font-medium text-green-400 tracking-wide">
              NEURAL CAPABILITIES MATRIX
            </span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Skills &
            <br />
            <span className="bg-gradient-to-r from-green-400 to-purple-400 bg-clip-text text-transparent">
              Neural Expertise
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            A comprehensive quantum skill matrix honed through years of neural processing, 
            continuous AI learning, and successful multi-dimensional project delivery.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 mb-20">
          {/* Skills Categories */}
          {skills.map((category, categoryIndex) => {
            const { icon: IconComponent, color } = categoryIcons[categoryIndex];
            
            return (
              <div
                key={categoryIndex}
                className={`transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ animationDelay: `${categoryIndex * 0.2}s` }}
              >
                <div className="relative p-8 bg-gradient-to-br from-gray-900/40 to-black/40 backdrop-blur-sm border border-gray-700/30 rounded-2xl hover:border-cyan-500/30 transition-all duration-500">
                  {/* Category Header */}
                  <div className="flex items-center mb-8">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${color} bg-opacity-20`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white ml-4">
                      {category.category}
                    </h3>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-6">
                    {category.items.map((skill, itemIndex) => (
                      <div key={itemIndex} className="group">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-300">
                            {skill.name}
                          </span>
                          <span className="text-sm font-bold text-cyan-400">
                            {skill.level}%
                          </span>
                        </div>
                        
                        {/* Quantum Progress Bar */}
                        <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-r from-gray-700 to-gray-800 rounded-full"></div>
                          <div 
                            className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-1000 ${
                              animatedBars.has(`${categoryIndex}-${itemIndex}`) 
                                ? `w-[${skill.level}%]` 
                                : 'w-0'
                            }`}
                            style={{ 
                              width: animatedBars.has(`${categoryIndex}-${itemIndex}`) ? `${skill.level}%` : '0%',
                              boxShadow: animatedBars.has(`${categoryIndex}-${itemIndex}`) ? `0 0 10px rgba(0, 255, 255, 0.3)` : 'none'
                            }}
                          ></div>
                          
                          {/* Quantum Glow Effect */}
                          <div className={`absolute top-0 right-0 w-4 h-full bg-gradient-to-l from-white/30 to-transparent rounded-full opacity-0 ${
                            animatedBars.has(`${categoryIndex}-${itemIndex}`) ? 'animate-pulse opacity-100' : ''
                          } transition-opacity duration-500`}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tools & Platforms */}
        <div className={`transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              Quantum <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Tools & Platforms</span>
            </h3>
            <p className="text-gray-300">
              Master-level proficiency in advanced neural tools and quantum platforms
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {tools.map((tool, index) => {
              const IconComponent = tool.icon;
              
              return (
                <div
                  key={index}
                  className="group relative p-6 bg-gradient-to-br from-gray-900/30 to-black/30 backdrop-blur-sm border border-gray-700/30 rounded-xl hover:border-cyan-500/50 transition-all duration-300"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {/* Holographic Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative z-10 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 mb-4 bg-gradient-to-r from-gray-800 to-black rounded-lg group-hover:from-cyan-500/20 group-hover:to-purple-500/20 transition-all duration-300">
                      <IconComponent className="w-6 h-6 text-cyan-400 group-hover:text-white transition-colors duration-300" />
                    </div>
                    
                    <h4 className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-300 mb-2">
                      {tool.name}
                    </h4>
                    
                    <div className="text-xs text-cyan-400 font-bold">
                      {tool.level}%
                    </div>
                  </div>

                  {/* Neural Pulse Effect */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Status Badge */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-500/20 to-cyan-500/20 border border-green-500/30 rounded-full">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse mr-3"></div>
            <span className="text-green-400 font-medium">
              Available for Quantum Projects • Neural Networks Active
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;