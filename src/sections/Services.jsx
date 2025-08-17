import React, { useState, useEffect, useRef } from 'react';

const Services = () => {
  const [activeService, setActiveService] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const services = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zm10 0a2 2 0 11-4 0 2 2 0 014 0M3 3h18v2H3V3z" />
        </svg>
      ),
      title: "Trucking Logistics",
      description: "Reliable overland freight solutions across all 50 states with real-time tracking and dedicated support.",
      features: ["Real-time GPS tracking", "24/7 monitoring", "50 state coverage", "Dedicated fleet"],
      color: "from-blue-400 to-indigo-600",
      bgPattern: "🚛",
      stats: { delivery: "98.5%", coverage: "50 states", fleet: "500+ trucks" }
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      title: "Air Freight",
      description: "Express air cargo services with customs clearance for time-sensitive shipments worldwide.",
      features: ["Next-day delivery", "Global network", "Customs expertise", "Temperature controlled"],
      color: "from-sky-400 to-blue-600",
      bgPattern: "✈️",
      stats: { speed: "24-48hrs", destinations: "200+ cities", reliability: "99.2%" }
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
        </svg>
      ),
      title: "Ocean Freight",
      description: "Cost-effective container shipping with full port-to-port management and cargo insurance.",
      features: ["FCL & LCL options", "Port management", "Cargo insurance", "Documentation"],
      color: "from-teal-400 to-cyan-600",
      bgPattern: "🚢",
      stats: { savings: "40-60%", ports: "300+ ports", containers: "10K+ TEU" }
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      title: "Customs Clearance",
      description: "Expert documentation and regulatory compliance for smooth border crossings and trade facilitation.",
      features: ["Expert compliance", "Document prep", "Duty optimization", "Trade consulting"],
      color: "from-purple-400 to-indigo-600",
      bgPattern: "📋",
      stats: { success: "99.8%", countries: "150+ countries", processing: "2-4 hours" }
    }
  ];

  // Intersection Observer for scroll animations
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
      className="relative py-24 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-blue-200 rounded-full opacity-10 animate-pulse blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-indigo-200 rounded-full opacity-10 animate-pulse delay-1000 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-200 rounded-full opacity-5 animate-spin" style={{animationDuration: '30s'}}></div>
      </div>

      {/* Floating icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-20 left-1/4 text-4xl animate-bounce" style={{animationDuration: '4s'}}>🚛</div>
        <div className="absolute top-40 right-1/4 text-3xl animate-bounce delay-1000" style={{animationDuration: '5s'}}>✈️</div>
        <div className="absolute bottom-40 left-1/3 text-4xl animate-bounce delay-500" style={{animationDuration: '6s'}}>🚢</div>
        <div className="absolute bottom-20 right-1/3 text-3xl animate-bounce delay-1500" style={{animationDuration: '4s'}}>📋</div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Enhanced header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full text-sm font-medium mb-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            <span>OUR SERVICES</span>
            <span className="w-2 h-2 bg-white rounded-full animate-pulse delay-500"></span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Comprehensive
            <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Freight Solutions
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            End-to-end logistics services tailored to your business requirements with 
            <span className="text-blue-600 font-semibold"> cutting-edge technology</span> and 
            <span className="text-indigo-600 font-semibold"> expert support</span>
          </p>

          {/* Decorative line */}
          <div className="flex justify-center mt-8">
            <div className="w-32 h-1 bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 rounded-full"></div>
          </div>
        </div>

        {/* Enhanced services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-transparent transform hover:scale-105 hover:-translate-y-2 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{
                animationDelay: `${index * 150}ms`
              }}
              onMouseEnter={() => setActiveService(index)}
              onMouseLeave={() => setActiveService(null)}
            >
              {/* Gradient border effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-100 rounded-3xl blur-xl transition-opacity duration-500 -z-10`}></div>
              
              {/* Background pattern */}
              <div className="absolute top-4 right-4 text-6xl opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                {service.bgPattern}
              </div>

              {/* Icon with enhanced styling */}
              <div className={`relative w-20 h-20 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300`}>
                {service.icon}
                <div className="absolute inset-0 bg-white rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  {service.description}
                </p>

                {/* Features list */}
                <div className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2 text-sm text-gray-500">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`}></div>
                      <span className="group-hover:text-gray-600 transition-colors duration-300">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 gap-2 mb-6 p-4 bg-gray-50 rounded-xl group-hover:bg-gradient-to-r group-hover:from-blue-50 group-hover:to-indigo-50 transition-all duration-300">
                  {Object.entries(service.stats).map(([key, value], statIndex) => (
                    <div key={statIndex} className="flex justify-between text-sm">
                      <span className="text-gray-500 capitalize">{key}:</span>
                      <span className="font-semibold text-gray-700">{value}</span>
                    </div>
                  ))}
                </div>

                {/* Enhanced CTA */}
                <button className={`group/btn relative w-full bg-gradient-to-r ${service.color} text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 overflow-hidden`}>
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    <span>Learn More</span>
                    <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-20 transition-opacity duration-300"></div>
                </button>
              </div>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA section */}
        <div className="text-center bg-white rounded-3xl p-12 shadow-xl border border-gray-100">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Need a Custom Solution?
          </h3>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Our logistics experts can design a tailored freight solution that perfectly fits your business needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              Get Custom Quote
            </button>
            <button className="border-2 border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 font-bold py-4 px-8 rounded-xl transition-all duration-300 hover:bg-blue-50">
              Schedule Consultation
            </button>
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

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Services;