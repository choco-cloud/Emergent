import React from 'react';
import { skills, tools } from '../mock';

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Skills & Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive skill set honed through years of experience, continuous learning, 
            and successful project delivery.
          </p>
        </div>

        {/* Skills Categories */}
        <div className="grid lg:grid-cols-3 gap-12 mb-16">
          {skills.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
                {category.category}
              </h3>
              
              <div className="space-y-4">
                {category.items.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">
                        {skill.name}
                      </span>
                      <span className="text-sm font-semibold text-blue-600">
                        {skill.level}%
                      </span>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tools & Platforms */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Tools & Platforms</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
            {tools.map((tool, index) => (
              <div 
                key={index}
                className="bg-gray-50 p-4 rounded-lg text-center hover:bg-gray-100 transition-colors duration-200"
              >
                <span className="text-sm font-medium text-gray-700">{tool}</span>
              </div>
            ))}
          </div>

          <div className="inline-flex items-center px-6 py-3 bg-green-100 text-green-800 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-3 animate-pulse"></div>
            <span className="font-medium">Available for new projects</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;