import { useState, useEffect } from 'react';
import { Search, ShoppingCart, Menu, X } from 'lucide-react';

const Navbar = ({ cartCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#131921] ${
        isScrolled ? 'py-2 shadow-md' : 'py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo and Brand Name - Top Left */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <a href="#home" className="flex items-center gap-3 group py-2 px-2 hover:outline hover:outline-1 hover:outline-white rounded">
              <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden bg-white p-1 flex-shrink-0">
                <img 
                  src="/sure.jpg" 
                  alt="Digimart Logo" 
                  className="w-full h-full object-cover rounded-full"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <span className="text-xl md:text-2xl font-bold text-white whitespace-nowrap">
                Digimart
              </span>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <a href="#home" className="text-white hover:text-orange-300 transition-colors font-medium text-sm px-3 py-2 rounded hover:outline hover:outline-1 hover:outline-white">
              Home
            </a>
            <a href="#features" className="text-white hover:text-orange-300 transition-colors font-medium text-sm px-3 py-2 rounded hover:outline hover:outline-1 hover:outline-white">
              Features
            </a>
            <a href="#categories" className="text-white hover:text-orange-300 transition-colors font-medium text-sm px-3 py-2 rounded hover:outline hover:outline-1 hover:outline-white">
              Categories
            </a>
            <a href="#shop" className="text-white hover:text-orange-300 transition-colors font-medium text-sm px-3 py-2 rounded hover:outline hover:outline-1 hover:outline-white">
              Shop
            </a>
            <a href="#about" className="text-white hover:text-orange-300 transition-colors font-medium text-sm px-3 py-2 rounded hover:outline hover:outline-1 hover:outline-white">
              About
            </a>
            <a href="#contact" className="text-white hover:text-orange-300 transition-colors font-medium text-sm px-3 py-2 rounded hover:outline hover:outline-1 hover:outline-white">
              Contact
            </a>
          </div>

          {/* Search and Cart */}
          <div className="hidden md:flex items-center space-x-4 flex-1 max-w-2xl mx-4">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search Digimart"
                className="w-full px-4 py-2.5 pl-10 pr-12 rounded-l-md text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <button className="absolute right-0 top-0 bottom-0 bg-[#FEB169] hover:bg-[#F3A847] text-gray-900 px-4 rounded-r-md font-medium text-sm transition-colors">
                Search
              </button>
            </div>
            <button className="relative p-2 hover:outline hover:outline-1 hover:outline-white rounded group">
              <ShoppingCart className="w-6 h-6 text-white" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#F08804] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
              <span className="hidden lg:inline text-white text-xs mt-1">Cart</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-white hover:text-orange-300 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden mt-4 transition-all duration-300 overflow-hidden ${
            isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-[#131921] border border-gray-700 rounded-lg p-4 space-y-4 shadow-lg">
            <a
              href="#home"
              className="block text-white hover:text-orange-300 transition-colors font-medium py-2 border-b border-gray-700"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </a>
            <a
              href="#features"
              className="block text-white hover:text-orange-300 transition-colors font-medium py-2 border-b border-gray-700"
              onClick={() => setIsMenuOpen(false)}
            >
              Features
            </a>
            <a
              href="#categories"
              className="block text-white hover:text-orange-300 transition-colors font-medium py-2 border-b border-gray-700"
              onClick={() => setIsMenuOpen(false)}
            >
              Categories
            </a>
            <a
              href="#shop"
              className="block text-white hover:text-orange-300 transition-colors font-medium py-2 border-b border-gray-700"
              onClick={() => setIsMenuOpen(false)}
            >
              Shop
            </a>
            <a
              href="#about"
              className="block text-white hover:text-orange-300 transition-colors font-medium py-2 border-b border-gray-700"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </a>
            <a
              href="#contact"
              className="block text-white hover:text-orange-300 transition-colors font-medium py-2 border-b border-gray-700"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </a>
            <div className="relative pt-2">
              <input
                type="text"
                placeholder="Search Digimart"
                className="bg-white w-full px-4 py-2 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>
            <button className="relative w-full p-2 flex items-center justify-center bg-[#37475A] hover:bg-[#485769] rounded-md">
              <ShoppingCart className="w-6 h-6 text-white" />
              {cartCount > 0 && (
                <span className="absolute -top-1 right-1/3 bg-[#F08804] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

