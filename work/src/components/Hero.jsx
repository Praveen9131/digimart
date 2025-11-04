import { Sparkles, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

const Hero = () => {
  const [currentText, setCurrentText] = useState(0);
  
  const animatedTexts = [
    'Premium Digital Products',
    'Quality That Matters',
    'Your Digital Marketplace',
    'Excellence Delivered'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % animatedTexts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [animatedTexts.length]);

  return (
    <section
      id="home"
      className="relative min-h-[600px] flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-b from-[#232F3E] via-white to-[#EAEDED]"
      data-animate
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Hero Banner - Amazon Style */}
          <div className="lg:col-span-3 relative">
            <div className="bg-gradient-to-r from-[#232F3E] to-[#131921] rounded-lg overflow-hidden h-[400px] flex items-center justify-center">
              <div className="text-center text-white p-8">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">
                  Welcome to Digimart
                </h1>
                <div className="mb-6 h-12 flex items-center justify-center">
                  <span className="text-2xl md:text-3xl font-bold">
                    {animatedTexts.map((text, index) => (
                      <span
                        key={index}
                        className={`absolute transition-all duration-500 ${
                          index === currentText
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 translate-y-4'
                        }`}
                      >
                        {text}
                      </span>
                    ))}
                  </span>
                </div>
                <p className="text-lg text-gray-200 mb-6">
                  Discover premium digital products and services
                </p>
                <button className="bg-[#FFD814] hover:bg-[#F7CA00] text-black font-semibold px-8 py-3 rounded-md transition-colors">
                  Shop Now
                </button>
              </div>
            </div>
          </div>

          {/* Side Panel */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-2">Sign in for best experience</h3>
              <button className="w-full bg-[#FFD814] hover:bg-[#F7CA00] text-black font-semibold py-2 rounded-md text-sm transition-colors">
                Sign in securely
              </button>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-2">New customer?</h3>
              <a href="#" className="text-[#007185] hover:text-[#C7511F] text-sm">
                Start here →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

