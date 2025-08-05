import React, { useState, useEffect, useRef } from 'react';
import { Award, Clock, Target, Heart } from 'lucide-react';

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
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

  const features = [
    {
      icon: Award,
      title: "Certified Professional",
      description: "Advanced certifications in business administration"
    },
    {
      icon: Target,
      title: "Results-Driven",
      description: "Focused on delivering measurable outcomes that drive your business forward"
    },
    {
      icon: Clock,
      title: "Time-Efficient", 
      description: "Streamlined processes that save you hours every week and boost productivity"
    },
    {
      icon: Heart,
      title: "Client-Centered",
      description: "Personalized service tailored to your unique business needs and goals"
    }
  ];

  const whyChooseMe = [
    "5+ years of proven experience",
    "Expertise in multiple business tools",
    "Flexible working arrangements",
    "Proactive communication style",
    "Commitment to confidentiality",
    "Continuous skill development"
  ];

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="py-20 bg-white dark:bg-gray-800 transition-all duration-500"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-300">
            About Your Virtual Assistant
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto transition-colors duration-300">
            With over 5 years of experience helping businesses scale and optimize their operations, 
            I specialize in transforming chaos into streamlined success.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Left Column - Content */}
          <div className={`transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 transition-colors duration-300">
              Dedicated to Your Success
            </h3>
            
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed transition-colors duration-300">
              I understand that every business is unique. That's why I take the time to learn 
              your processes, understand your goals, and adapt my services to fit seamlessly 
              into your workflow.
            </p>
            
            <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed transition-colors duration-300">
              From administrative tasks to project management, I handle the details so you can 
              focus on growing your business and achieving your vision.
            </p>

            <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-xl transition-all duration-300">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 transition-colors duration-300">Why Choose Me?</h4>
              <ul className="space-y-3">
                {whyChooseMe.map((item, index) => (
                  <li key={index} className="flex items-center text-gray-600 dark:text-gray-300 transition-all duration-300 hover:translate-x-2">
                    <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3 flex-shrink-0 transition-colors duration-300"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column - Image */}  
          <div className={`relative transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <div className="relative group">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
                alt="Professional workspace"
                className="w-full h-96 object-cover rounded-2xl shadow-lg transform group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 dark:from-blue-400/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            
            {/* Background Decoration */}
            <div className="absolute -top-4 -right-4 w-full h-full bg-blue-200 dark:bg-blue-800 rounded-2xl -z-10 transform group-hover:rotate-2 transition-all duration-500"></div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`group text-center p-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg mb-4 group-hover:bg-blue-200 dark:group-hover:bg-blue-800 transition-all duration-300">
                <feature.icon className="w-6 h-6 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-all duration-300" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 transition-colors duration-300">
                {feature.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed transition-colors duration-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;