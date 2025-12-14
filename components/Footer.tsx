import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/1015/1920/600" 
          alt="Footer Background" 
          className="w-full h-full object-cover brightness-[0.15]"
        />
      </div>

      <div className="relative z-10 w-full py-20 px-4 flex flex-col items-center justify-center text-center">
        
        {/* Logo */}
        <div className="w-10 h-10 bg-white flex items-center justify-center rounded-sm mb-8">
          <span className="text-black font-bold font-serif text-xl">F</span>
        </div>

        {/* Assignment Info */}
        <div className="text-gray-300 space-y-2 mb-12 font-sans text-sm md:text-base">
          <p className="font-medium text-white">Assignment - Web Front-End Fundamentals</p>
          <p>Student ID: 202549526153</p>
          <p>Submitted: 8 December 2025</p>
        </div>

        {/* Back to Top Button */}
        <button 
          onClick={scrollToTop}
          className="group flex items-center gap-2 bg-[#A69260] hover:bg-[#BCA776] text-white px-6 py-3 rounded-full text-xs font-bold tracking-widest transition-all duration-300 mb-16"
        >
          BACK TO TOP
        </button>

        {/* Divider */}
        <div className="w-full max-w-6xl h-px bg-white/10 mb-8"></div>

        {/* Copyright */}
        <div className="w-full max-w-6xl flex flex-col md:flex-row justify-between items-center text-[10px] md:text-xs text-gray-500 gap-4">
          <p>© 2025 Web Front-End Fundamentals Assignment. Created with <span className="text-red-500">♥</span> for educational purposes.</p>
          <p>Proudly designed by <span className="underline decoration-1 underline-offset-2">Ibrahim Khalil</span></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;