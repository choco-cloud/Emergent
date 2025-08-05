import React from 'react';
import { Award, Clock, Target, Heart } from 'lucide-react';

const AboutSection = () => {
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
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About Your Virtual Assistant
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            With over 5 years of experience helping businesses scale and optimize their operations, 
            I specialize in transforming chaos into streamlined success.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Left Column - Content */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Dedicated to Your Success
            </h3>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              I understand that every business is unique. That's why I take the time to learn 
              your processes, understand your goals, and adapt my services to fit seamlessly 
              into your workflow.
            </p>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              From administrative tasks to project management, I handle the details so you can 
              focus on growing your business and achieving your vision.
            </p>

            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Why Choose Me?</h4>
              <ul className="space-y-2">
                {whyChooseMe.map((item, index) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 flex-shrink-0"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column - Image */}  
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
              alt="Professional workspace"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                <feature.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h4>
              <p className="text-gray-600 text-sm">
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