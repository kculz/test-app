import React, { useState, useEffect, useRef } from 'react';

const Process = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);
  const sectionRef = useRef(null);

  const steps = [
    {
      step: "01",
      title: "Request a Quote",
      description: "Submit your shipment details through our online form or contact our team directly for personalized assistance.",
      icon: "📝",
      details: ["Online quote form", "Instant pricing", "24/7 availability", "Expert consultation"],
      color: "from-emerald-400 to-teal-600",
      bgIcon: "💬",
      timeline: "Instant Response"
    },
    {
      step: "02",
      title: "Plan & Prepare",
      description: "We analyze your requirements and prepare the optimal logistics solution with route planning and documentation.",
      icon: "📊",
      details: ["Route optimization", "Documentation prep", "Risk assessment", "Timeline planning"],
      color: "from-blue-400 to-indigo-600",
      bgIcon: "🎯",
      timeline: "2-4 Hours"
    },
    {
      step: "03",
      title: "Pickup & Transport",
      description: "Your goods are collected and transported using the most efficient method with real-time tracking updates.",
      icon: "🚛",
      details: ["Professional pickup", "Real-time tracking", "Secure transport", "Status updates"],
      color: "from-orange-400 to-red-500",
      bgIcon: "🛣️",
      timeline: "On Schedule"
    },
    {
      step: "04",
      title: "Delivery & Support",
      description: "Final delivery with complete documentation, proof of delivery, and comprehensive after-sales support.",
      icon: "🏁",
      details: ["Proof of delivery", "Documentation", "Quality check", "After-sales support"],
      color: "from-purple-400 to-pink-500",
      bgIcon: "✅",
      timeline: "Complete"
    }
  ];

  // Auto-progress animation
  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isVisible, steps.length]);

  // Progress bar animation
  useEffect(() => {
    if (!isVisible) return;

    const timer = setTimeout(() => {
      setProgressWidth(((activeStep + 1) / steps.length) * 100);
    }, 500);

    return () => clearTimeout(timer);
  }, [activeStep, isVisible]);

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative py-24 bg-gradient-to-br from-gray-50 via-slate-50 to-blue-50 overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full opacity-10 animate-pulse blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-200 rounded-full opacity-10 animate-pulse delay-1000 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-200 rounded-full opacity-5 animate-spin" style={{animationDuration: '25s'}}></div>
      </div>

      {/* Floating process icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        <div className="absolute top-16 left-1/4 text-6xl animate-float" style={{animationDelay: '0s'}}>📝</div>
        <div className="absolute top-32 right-1/4 text-5xl animate-float" style={{animationDelay: '1s'}}>📊</div>
        <div className="absolute bottom-32 left-1/3 text-6xl animate-float" style={{animationDelay: '2s'}}>🚛</div>
        <div className="absolute bottom-16 right-1/3 text-5xl animate-float" style={{animationDelay: '3s'}}>🏁</div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Enhanced header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-full text-sm font-bold mb-8 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105">
            <div className="w-3 h-3 bg-white rounded-full animate-ping"></div>
            <span className="tracking-wider">OUR PROCESS</span>
            <div className="w-3 h-3 bg-white rounded-full animate-ping delay-500"></div>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            How It
            <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Works
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Simple, transparent steps to get your goods where they need to be with 
            <span className="text-blue-600 font-semibold"> maximum efficiency</span> and 
            <span className="text-indigo-600 font-semibold"> complete transparency</span>
          </p>

          {/* Overall progress indicator */}
          <div className="max-w-2xl mx-auto">
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>Start</span>
              <span className="text-blue-600 font-semibold">Step {activeStep + 1} of {steps.length}</span>
              <span>Complete</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${progressWidth}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Enhanced process flow */}
        <div className="relative mb-16">
          {/* Desktop connecting line */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-1 bg-gray-200 rounded-full">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 via-blue-500  to-purple-500 rounded-full transition-all duration-2000 ease-out"
              style={{ width: `${progressWidth}%` }}
            ></div>
          </div>
          
          {/* Steps grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div 
                key={index}
                className={`group relative transition-all duration-700 ${
                  isVisible ? 'animate-fade-in-up' : 'opacity-0'
                } ${
                  activeStep === index ? 'scale-105 z-20' : 'hover:scale-105'
                }`}
                style={{
                  animationDelay: `${index * 200}ms`
                }}
                onMouseEnter={() => setActiveStep(index)}
              >
                {/* Main card */}
                <div className={`relative bg-white rounded-3xl p-8 shadow-lg transition-all duration-500 border-2 ${
                  activeStep === index 
                    ? 'shadow-2xl border-transparent' 
                    : 'border-gray-100 hover:border-gray-200'
                }`}>
                  
                  {/* Gradient border effect for active step */}
                  {activeStep === index && (
                    <div className={`absolute inset-0 bg-gradient-to-r ${step.color} opacity-20 rounded-3xl blur-xl transition-opacity duration-500`}></div>
                  )}

                  {/* Background icon */}
                  <div className="absolute top-4 right-4 text-7xl opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                    {step.bgIcon}
                  </div>

                  {/* Step number with enhanced styling */}
                  <div className={`relative w-20 h-20 bg-gradient-to-r ${step.color} rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6 shadow-lg group-hover:shadow-2xl transition-all duration-500 ${
                    activeStep === index ? 'animate-pulse scale-110' : ''
                  }`}>
                    <span className="relative z-10">{step.step}</span>
                    <div className="absolute inset-0 bg-white rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  </div>

                  {/* Timeline badge */}
                  <div className={`inline-flex items-center px-3 py-1 bg-gradient-to-r ${step.color} bg-opacity-10 rounded-full text-xs font-semibold mb-4`}>
                    <div className={`w-2 h-2 bg-gradient-to-r ${step.color} rounded-full mr-2 ${
                      activeStep === index ? 'animate-ping' : ''
                    }`}></div>
                    {step.timeline}
                  </div>

                  {/* Main icon */}
                  <div className={`text-5xl mb-6 transition-transform duration-300 ${
                    activeStep === index ? 'scale-110 animate-bounce' : 'group-hover:scale-110'
                  }`}>
                    {step.icon}
                  </div>

                  {/* Content */}
                  <h3 className={`text-2xl font-bold mb-4 transition-colors duration-300 ${
                    activeStep === index ? 'text-blue-600' : 'text-gray-900 group-hover:text-blue-600'
                  }`}>
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    {step.description}
                  </p>

                  {/* Feature details */}
                  <div className="space-y-3">
                    {step.details.map((detail, detailIndex) => (
                      <div 
                        key={detailIndex} 
                        className={`flex items-center space-x-3 text-sm transition-all duration-300 ${
                          activeStep === index ? 'text-gray-700' : 'text-gray-500 group-hover:text-gray-600'
                        }`}
                      >
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${step.color} ${
                          activeStep === index ? 'animate-pulse' : ''
                        }`}></div>
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>

                  {/* Progress indicator for active step */}
                  {activeStep === index && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-100 rounded-b-3xl overflow-hidden">
                      <div className={`h-full bg-gradient-to-r ${step.color} animate-pulse`}></div>
                    </div>
                  )}
                </div>

                {/* Connection arrow for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-20 -right-4 z-30">
                    <div className={`w-8 h-8 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center shadow-lg transition-all duration-500 ${
                      activeStep >= index ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                    }`}>
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced CTA section */}
        <div className="text-center bg-white rounded-3xl p-12 shadow-2xl border border-gray-100 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 opacity-50"></div>
          <div className="relative z-10">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust us with their logistics needs
            </p>
            
            {/* Stats row */}
            <div className="grid grid-cols-3 gap-8 mb-8 max-w-lg mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">2.4k+</div>
                <div className="text-sm text-gray-500">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-indigo-600">98.7%</div>
                <div className="text-sm text-gray-500">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">24/7</div>
                <div className="text-sm text-gray-500">Support</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Start Your Shipment
              </button>
              <button className="border-2 border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 font-bold py-4 px-8 rounded-xl transition-all duration-300 hover:bg-blue-50">
                Get Free Quote
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Process;