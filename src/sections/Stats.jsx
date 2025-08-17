import React, { useState, useEffect, useRef } from 'react';

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedNumbers, setAnimatedNumbers] = useState({});
  const sectionRef = useRef(null);

  const stats = [
    { 
      number: "15+", 
      label: "Years Experience", 
      icon: "🏆",
      description: "Industry Leadership",
      gradient: "from-yellow-400 to-orange-500"
    },
    { 
      number: "2.4k", 
      label: "Clients Served", 
      icon: "🤝",
      description: "Trusted Partnerships",
      gradient: "from-green-400 to-blue-500"
    },
    { 
      number: "98.7%", 
      label: "On-Time Delivery", 
      icon: "⚡",
      description: "Reliability Guaranteed",
      gradient: "from-purple-400 to-pink-500"
    },
    { 
      number: "50", 
      label: "States Covered", 
      icon: "🌎",
      description: "Nationwide Reach",
      gradient: "from-cyan-400 to-indigo-500"
    }
  ];

  // Intersection Observer for animation trigger
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          animateNumbers();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Number animation function
  const animateNumbers = () => {
    stats.forEach((stat, index) => {
      const numericValue = parseFloat(stat.number.replace(/[^0-9.]/g, ''));
      const suffix = stat.number.replace(/[0-9.]/g, '');
      
      let current = 0;
      const increment = numericValue / 60; // 60 frames for smooth animation
      const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          current = numericValue;
          clearInterval(timer);
        }
        
        setAnimatedNumbers(prev => ({
          ...prev,
          [index]: current.toFixed(stat.number.includes('.') ? 1 : 0) + suffix
        }));
      }, 16); // ~60fps
    });
  };

  return (
    <section 
      ref={sectionRef}
      className="relative py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500 rounded-full opacity-10 animate-pulse blur-xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-purple-500 rounded-full opacity-10 animate-pulse delay-1000 blur-xl"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-cyan-400 rounded-full opacity-5 animate-bounce blur-lg" style={{animationDuration: '4s'}}></div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            Our Track Record
          </h2>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            Numbers that speak to our commitment to excellence and reliability
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`group relative bg-white bg-opacity-5 backdrop-blur-sm rounded-2xl p-8 border border-white border-opacity-10 hover:bg-opacity-10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{
                animationDelay: `${index * 150}ms`
              }}
            >
              {/* Gradient border effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-20 rounded-2xl transition-opacity duration-300 blur-sm`}></div>
              
              {/* Icon with gradient background */}
              <div className={`relative w-16 h-16 bg-gradient-to-r ${stat.gradient} rounded-xl flex items-center justify-center text-2xl mb-6 mx-auto shadow-lg group-hover:shadow-2xl transition-shadow duration-300`}>
                <span className="filter drop-shadow-sm">{stat.icon}</span>
              </div>

              {/* Animated number */}
              <div className="text-center relative">
                <div className={`text-5xl md:text-6xl font-bold mb-3 bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300`}>
                  {isVisible ? (animatedNumbers[index] || stat.number) : '0'}
                </div>
                
                {/* Main label */}
                <div className="text-lg font-semibold text-white mb-2 group-hover:text-blue-200 transition-colors duration-300">
                  {stat.label}
                </div>
                
                {/* Description */}
                <div className="text-sm text-blue-200 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                  {stat.description}
                </div>

                {/* Hover effect indicator */}
                <div className="absolute -inset-4 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-5 rounded-xl transition-opacity duration-300"></div>
              </div>

              {/* Progress indicator */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white bg-opacity-10 rounded-b-2xl overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${stat.gradient} transform -translate-x-full group-hover:translate-x-0 transition-transform duration-1000 ease-out`}
                  style={{
                    transitionDelay: isVisible ? `${index * 200 + 500}ms` : '0ms'
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom decorative elements */}
        <div className="flex justify-center mt-16 space-x-4">
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-300"></div>
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-700"></div>
        </div>

        {/* Achievement badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 opacity-60">
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mx-auto mb-2 flex items-center justify-center">
              <span className="text-white text-xl font-bold">★</span>
            </div>
            <div className="text-xs text-blue-200">Industry Leader</div>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full mx-auto mb-2 flex items-center justify-center">
              <span className="text-white text-xl font-bold">✓</span>
            </div>
            <div className="text-xs text-blue-200">Quality Assured</div>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mx-auto mb-2 flex items-center justify-center">
              <span className="text-white text-xl font-bold">⚡</span>
            </div>
            <div className="text-xs text-blue-200">Fast Delivery</div>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full mx-auto mb-2 flex items-center justify-center">
              <span className="text-white text-xl font-bold">🌐</span>
            </div>
            <div className="text-xs text-blue-200">Global Network</div>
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

export default Stats;