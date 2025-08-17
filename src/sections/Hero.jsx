import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-2 h-2 bg-blue-300 rounded-full animate-ping"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-indigo-300 rounded-full animate-pulse"></div>
        <div className="absolute bottom-40 left-1/4 w-1.5 h-1.5 bg-cyan-300 rounded-full animate-ping delay-1000"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-blue-200 rounded-full animate-pulse delay-500"></div>
        <div className="absolute bottom-60 right-10 w-2 h-2 bg-indigo-200 rounded-full animate-ping delay-700"></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-blue-300 border-opacity-20 rounded-full animate-spin" style={{animationDuration: '20s'}}></div>
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 border-2 border-indigo-300 border-opacity-30 rotate-45 animate-pulse"></div>
        <div className="absolute top-1/2 left-10 w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-10 rounded-lg animate-bounce" style={{animationDuration: '3s'}}></div>
      </div>

      <div className="container mx-auto px-6 py-16 md:py-24 lg:py-32 relative z-10">
        <div className="flex flex-col lg:flex-row items-center min-h-[80vh]">
          {/* Enhanced text content */}
          <div className="lg:w-1/2 mb-12 lg:mb-0 animate-fade-in">
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-blue-500 bg-opacity-20 backdrop-blur-sm rounded-full text-sm font-medium border border-blue-400 border-opacity-30 mb-4">
                🌐 Trusted Worldwide
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8 bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent">
              Global Freight Solutions
              <span className="block text-4xl md:text-5xl lg:text-6xl mt-2 bg-gradient-to-r from-blue-300 to-indigo-300 bg-clip-text text-transparent">
                & Customs Expertise
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-10 opacity-90 max-w-2xl leading-relaxed">
              Streamlining your supply chain with seamless logistics and customs clearance services worldwide. 
              <span className="block mt-2 text-lg text-blue-200">Fast • Reliable • Global</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button className="group bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4 px-10 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25">
                <span className="flex items-center justify-center space-x-2">
                  <span>Get Free Quote</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </span>
              </button>
              
              <button className="group border-2 border-white border-opacity-30 hover:bg-white hover:bg-opacity-10 backdrop-blur-sm font-bold py-4 px-10 rounded-xl transition-all duration-300 transform hover:scale-105">
                <span className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M19 10a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span>Learn More</span>
                </span>
              </button>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center space-x-8 opacity-70">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">24/7 Support</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-300"></div>
                <span className="text-sm">150+ Countries</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse delay-700"></div>
                <span className="text-sm">ISO Certified</span>
              </div>
            </div>
          </div>

          {/* Enhanced visual element */}
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative w-full max-w-2xl">
              {/* Floating orbs */}
              <div className="absolute -top-8 -left-8 w-40 h-40 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full opacity-20 animate-pulse blur-xl"></div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full opacity-20 animate-pulse delay-1000 blur-xl"></div>
              <div className="absolute top-1/2 -left-12 w-24 h-24 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full opacity-15 animate-bounce blur-lg" style={{animationDuration: '4s'}}></div>
              
              {/* Main dashboard card */}
              <div className="relative bg-white bg-opacity-10 backdrop-blur-md rounded-3xl p-8 border border-white border-opacity-20 shadow-2xl transform hover:scale-105 transition-all duration-500">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-2xl">Live Tracking</h3>
                      <p className="text-blue-200 text-sm">Real-time shipment updates</p>
                    </div>
                  </div>
                  <div className="px-4 py-2 bg-green-500 bg-opacity-20 rounded-full">
                    <span className="text-green-300 text-sm font-medium">● Active</span>
                  </div>
                </div>
                
                {/* Shipment details */}
                <div className="space-y-6">
                  <div className="bg-white bg-opacity-15 rounded-2xl p-6 backdrop-blur-sm">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <span className="text-lg font-bold">Shanghai, CN</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                          <span className="text-sm text-blue-200">Container Port</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-block px-3 py-1 bg-yellow-500 bg-opacity-20 text-yellow-300 text-sm font-medium rounded-full">
                          In Transit
                        </span>
                        <div className="text-xs text-gray-300 mt-1">ID: SH2024-789</div>
                      </div>
                    </div>
                    
                    {/* Progress bar */}
                    <div className="relative mb-4">
                      <div className="h-3 bg-white bg-opacity-20 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full transition-all duration-1000 ease-out animate-pulse" style={{width: '75%'}}></div>
                      </div>
                      <div className="flex justify-between mt-2 text-xs">
                        <span className="text-blue-200">Departed</span>
                        <span className="text-yellow-300 font-medium">Sea Transit</span>
                        <span className="text-gray-400">Customs</span>
                        <span className="text-gray-400">Delivery</span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center pt-4 border-t border-white border-opacity-20">
                      <div>
                        <span className="text-lg font-bold">Los Angeles, US</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                          <span className="text-sm text-gray-300">Destination Port</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-bold text-green-400">5</span>
                        <div className="text-sm text-green-300">Days ETA</div>
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-white bg-opacity-10 rounded-xl backdrop-blur-sm">
                      <div className="text-2xl font-bold text-blue-300">2.4k</div>
                      <div className="text-xs text-gray-300">Containers</div>
                    </div>
                    <div className="text-center p-4 bg-white bg-opacity-10 rounded-xl backdrop-blur-sm">
                      <div className="text-2xl font-bold text-green-300">99.8%</div>
                      <div className="text-xs text-gray-300">On Time</div>
                    </div>
                    <div className="text-center p-4 bg-white bg-opacity-10 rounded-xl backdrop-blur-sm">
                      <div className="text-2xl font-bold text-indigo-300">45</div>
                      <div className="text-xs text-gray-300">Routes</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full">
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.05)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
            </linearGradient>
          </defs>
          <path
            fill="url(#waveGradient)"
            d="M0,64L48,80C96,96,192,128,288,128C384,128,480,96,576,85.3C672,75,768,85,864,106.7C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
          />
          <path
            fill="white"
            d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,117.3C672,107,768,117,864,138.7C960,160,1056,192,1152,192C1248,192,1344,160,1392,144L1440,128L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
          />
        </svg>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </section>
  );
};

export default Hero;