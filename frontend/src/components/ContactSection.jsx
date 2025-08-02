import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, Clock, MapPin, Send, Zap, Shield, Brain } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';
import { contact } from '../mock';

const ContactSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    projectDetails: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const sectionRef = useRef(null);
  const { toast } = useToast();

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

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Neural Connection Initiated! 🚀",
        description: "Your quantum message has been transmitted successfully. I'll respond within the quantum realm.",
        duration: 5000,
      });
      
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        company: '',
        projectDetails: ''
      });
      setIsSubmitting(false);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Neural Email',
      value: contact.email,
      description: contact.response,
      color: 'from-cyan-500 to-blue-500'
    },
    {
      icon: Phone,
      label: 'Quantum Phone',
      value: contact.phone,
      description: 'Available across all dimensions',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Clock,
      label: 'Operating Hours',
      value: contact.hours,
      description: 'Multi-dimensional availability',
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: contact.location,
      description: 'Serving clients globally',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-cyan-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-green-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-flex items-center px-4 py-2 mb-6 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-full">
            <Zap className="w-4 h-4 text-cyan-400 mr-2" />
            <span className="text-sm font-medium text-cyan-400 tracking-wide">
              NEURAL CONNECTION PORTAL
            </span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Let's Work
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Together
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Ready to quantum-enhance your business operations? Let's initiate a neural connection 
            and discuss how advanced AI consciousness can accelerate your dimensional success.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className={`transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <div className="relative p-8 bg-gradient-to-br from-gray-900/40 to-black/40 backdrop-blur-sm border border-gray-700/30 rounded-2xl">
              {/* Holographic Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 rounded-2xl"></div>
              
              <div className="relative z-10">
                <div className="flex items-center mb-8">
                  <div className="p-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg mr-4">
                    <Send className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Send a Quantum Message</h3>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        First Name
                      </label>
                      <Input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="bg-gray-800/50 border-gray-600/50 text-white focus:border-cyan-500 transition-colors duration-300"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Last Name
                      </label>
                      <Input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="bg-gray-800/50 border-gray-600/50 text-white focus:border-cyan-500 transition-colors duration-300"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="bg-gray-800/50 border-gray-600/50 text-white focus:border-cyan-500 transition-colors duration-300"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Company (Optional)
                    </label>
                    <Input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="bg-gray-800/50 border-gray-600/50 text-white focus:border-cyan-500 transition-colors duration-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Project Details
                    </label>
                    <Textarea
                      name="projectDetails"
                      value={formData.projectDetails}
                      onChange={handleInputChange}
                      rows={4}
                      className="bg-gray-800/50 border-gray-600/50 text-white focus:border-cyan-500 transition-colors duration-300 resize-none"
                      placeholder="Describe your quantum project requirements..."
                      required
                    />
                  </div>

                  <Button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-12 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>Transmitting Neural Signal...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <span>Initiate Quantum Connection</span>
                        <Send className="w-4 h-4" />
                      </div>
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className={`transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <div className="mb-8">
              <h3 className="text-3xl font-bold text-white mb-6">
                Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Neural Touch</span>
              </h3>
              <p className="text-gray-300 leading-relaxed">
                I'm here to quantum-enhance your success. Whether you need ongoing neural support 
                or have a specific multidimensional project in mind, let's start a consciousness 
                conversation about our potential collaboration.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="group relative p-6 bg-gradient-to-r from-gray-900/30 to-black/30 backdrop-blur-sm border border-gray-700/30 rounded-xl hover:border-cyan-500/50 transition-all duration-300"
                >
                  {/* Holographic Background */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${info.color} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity duration-300`}></div>
                  
                  <div className="relative z-10 flex items-start space-x-4">
                    <div className={`p-3 bg-gradient-to-r ${info.color} bg-opacity-20 rounded-lg`}>
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-white mb-1">{info.label}</h4>
                      <p className="text-cyan-400 font-medium mb-1">{info.value}</p>
                      <p className="text-gray-400 text-sm">{info.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Ready to Start CTA */}
            <div className="mt-8 p-6 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/20 rounded-xl">
              <div className="flex items-center mb-4">
                <Brain className="w-6 h-6 text-purple-400 mr-3" />
                <h4 className="text-lg font-semibold text-white">Ready to Get Quantum-Enhanced?</h4>
              </div>
              <p className="text-gray-300 text-sm mb-4">
                Schedule a free 30-minute neural consultation to discuss your dimensional needs 
                and how I can help streamline your quantum business operations.
              </p>
              <Button className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-400 hover:to-cyan-400 text-white font-semibold transition-all duration-300">
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4" />
                  <span>Schedule Neural Consultation</span>
                </div>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;