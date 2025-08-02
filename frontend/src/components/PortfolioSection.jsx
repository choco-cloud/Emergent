import React, { useState, useEffect, useRef } from 'react';
import { ExternalLink, Clock, Star, ArrowRight, Zap } from 'lucide-react';
import { portfolio } from '../mock';

const PortfolioSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="portfolio" 
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-gradient-to-l from-orange-500/10 to-red-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-flex items-center px-4 py-2 mb-6 bg-gradient-to-r from-orange-500/10 to-cyan-500/10 border border-orange-500/20 rounded-full">
            <Star className="w-4 h-4 text-orange-400 mr-2" />
            <span className="text-sm font-medium text-orange-400 tracking-wide">
              QUANTUM PORTFOLIO SHOWCASE
            </span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Proof of
            <br />
            <span className="bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent">
              Neural Excellence
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Real quantum results from real multi-dimensional projects. Witness how advanced neural processing 
            has helped businesses transcend traditional limitations and achieve quantum success.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {portfolio.map((project, index) => (
            <div
              key={project.id}
              className={`group relative transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
              onMouseEnter={() => setSelectedProject(project.id)}
              onMouseLeave={() => setSelectedProject(null)}
            >
              <div className="relative h-full bg-gradient-to-br from-gray-900/40 to-black/40 backdrop-blur-sm border border-gray-700/30 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-500">
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Holographic Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                  
                  {/* Duration Badge */}
                  <div className="absolute top-4 left-4 flex items-center px-3 py-1 bg-black/60 backdrop-blur-sm border border-gray-600/30 rounded-full text-xs text-gray-300">
                    <Clock className="w-3 h-3 mr-1" />
                    {project.duration}
                  </div>

                  {/* Quantum Level Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm border border-cyan-500/30 rounded-full text-xs text-cyan-400 font-bold">
                    Q{project.quantumLevel}%
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-400">{project.client}</p>
                    </div>
                    <ExternalLink className="w-5 h-5 text-gray-500 group-hover:text-cyan-400 transition-colors duration-300" />
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Results */}
                  <div className="space-y-2 mb-6">
                    <h4 className="text-sm font-semibold text-cyan-400 mb-3">Quantum Results Achieved</h4>
                    {project.results.slice(0, 3).map((result, idx) => (
                      <div key={idx} className="flex items-center text-xs text-gray-400">
                        <div className="w-1.5 h-1.5 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mr-2"></div>
                        {result}
                      </div>
                    ))}
                  </div>

                  {/* Tools Used */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tools.map((tool, idx) => (
                      <span 
                        key={idx}
                        className="px-2 py-1 bg-gray-800/50 border border-gray-600/30 rounded text-xs text-gray-400"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* View Case Study Button */}
                  <button className="group/btn w-full p-3 bg-gradient-to-r from-gray-800/30 to-black/30 border border-gray-600/30 rounded-lg text-sm font-medium text-gray-300 hover:from-cyan-500/20 hover:to-blue-500/20 hover:border-cyan-500/50 hover:text-white transition-all duration-300">
                    <div className="flex items-center justify-center space-x-2">
                      <span>View Quantum Case Study</span>
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                    </div>
                  </button>
                </div>

                {/* Quantum Energy Bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-800">
                  <div 
                    className={`h-full bg-gradient-to-r ${project.color} transition-all duration-1000 ${
                      selectedProject === project.id ? 'w-full' : 'w-0'
                    }`}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <div className={`text-center transition-all duration-1000 delay-600 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <button className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-orange-500 to-cyan-500 text-white font-semibold rounded-lg hover:from-orange-400 hover:to-cyan-400 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-orange-500/25">
            <span className="mr-3">View Complete Quantum Portfolio</span>
            <div className="flex items-center space-x-1">
              <Zap className="w-5 h-5" />
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;