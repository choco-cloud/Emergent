import React, { useState, useEffect, useRef } from 'react';
import { 
  FileText, Globe, MessageSquare, CheckCircle, Cloud, Target, 
  Video, Palette, Globe2, Mail, Calculator, ExternalLink 
} from 'lucide-react';
import { skills, tools } from '../mock';

const iconMap = {
  FileText,
  Globe,
  MessageSquare,
  CheckCircle: CheckCircle,
  Cloud,
  Target,
  Video,
  Palette,
  Globe2,
  Mail,
  Calculator,
  Kanban: CheckCircle // Using CheckCircle as fallback for Kanban
};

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

  return (
    <section 
      id="skills" 
      ref={sectionRef}
      className="py-20 bg-white dark:bg-gray-800 transition-all duration-500 relative overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 bg-green-300/10 dark:bg-green-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-purple-300/10 dark:bg-purple-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-300">
            Skills & Expertise
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto transition-colors duration-300">
            A comprehensive skill set honed through years of experience, continuous learning, 
            and successful project delivery.
          </p>
        </div>

        {/* Skills Categories */}
        <div className="grid lg:grid-cols-3 gap-12 mb-16">
          {skills.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className={`bg-gray-50 dark:bg-gray-700/50 p-8 rounded-xl border border-gray-200 dark:border-gray-600 transform hover:scale-105 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ animationDelay: `${categoryIndex * 0.2}s` }}
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 text-center transition-colors duration-300">
                {category.category}
              </h3>
              
              <div className="space-y-6">
                {category.items.map((skill, skillIndex) => (
                  <div key={skillIndex} className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-all duration-300">
                        {skill.name}
                      </span>
                      <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 transition-colors duration-300">
                        {skill.level}%
                      </span>
                    </div>
                    
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5 overflow-hidden">
                      <div 
                        className={`bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 h-2.5 rounded-full transition-all duration-1000 ease-out transform ${
                          animatedBars.has(`${categoryIndex}-${skillIndex}`) 
                            ? `w-[${skill.level}%] scale-y-100` 
                            : 'w-0 scale-y-75'
                        }`}
                        style={{ 
                          width: animatedBars.has(`${categoryIndex}-${skillIndex}`) ? `${skill.level}%` : '0%',
                          boxShadow: animatedBars.has(`${categoryIndex}-${skillIndex}`) ? '0 0 10px rgba(59, 130, 246, 0.5)' : 'none'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tools & Platforms */}
        <div className={`text-center transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 transition-colors duration-300">
            Tools & Platforms
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
            {tools.map((tool, index) => {
              const IconComponent = iconMap[tool.icon] || FileText;
              
              return (
                <a
                  key={index}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group bg-gray-50 dark:bg-gray-700/50 p-6 rounded-lg text-center hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600 transform hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex flex-col items-center space-y-3">
                    {/* Icon with gradient background */}
                    <div className={`w-12 h-12 bg-gradient-to-r ${tool.color} rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-xl`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    
                    {/* Tool name */}
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-all duration-300">
                      {tool.name}
                    </span>
                    
                    {/* External link icon */}
                    <ExternalLink className="w-3 h-3 text-gray-400 dark:text-gray-500 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  </div>
                  
                  {/* Hover glow effect */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${tool.color} opacity-0 group-hover:opacity-10 rounded-lg transition-opacity duration-300`}></div>
                </a>
              );
            })}
          </div>

          <div className="inline-flex items-center px-6 py-3 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 rounded-full border border-green-200 dark:border-green-700 transform hover:scale-105 transition-all duration-300">
            <div className="w-2 h-2 bg-green-500 dark:bg-green-400 rounded-full mr-3 animate-pulse"></div>
            <span className="font-medium">Available for new projects</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;