import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-china-bg/90 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Area */}
          <div className="flex-shrink-0 flex items-center">
            <div className="w-8 h-8 bg-china-dark flex items-center justify-center rounded-sm">
              <span className="text-white font-bold font-serif text-xl">F</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#" className="text-china-gold hover:text-china-gold-dark font-medium transition-colors border-b-2 border-china-gold">
              Home
            </a>
            <a href="#" className="text-china-gray hover:text-china-dark font-medium transition-colors">
              Wuzhou University
            </a>
            <a href="#" className="text-china-gray hover:text-china-dark font-medium transition-colors">
              Share my view
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-china-dark hover:text-china-gold focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg absolute w-full left-0">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="block px-3 py-2 text-china-gold font-medium bg-gray-50 rounded-md">
              Home
            </a>
            <a href="#" className="block px-3 py-2 text-china-gray hover:text-china-dark hover:bg-gray-50 rounded-md transition-colors">
              Wuzhou University
            </a>
            <a href="#" className="block px-3 py-2 text-china-gray hover:text-china-dark hover:bg-gray-50 rounded-md transition-colors">
              Share my view
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;