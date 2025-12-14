import React from 'react';
import { Play } from 'lucide-react';
import { UNESCO_SITES } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="w-full pt-12 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Title Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-china-dark mb-6 leading-tight">
          China in My Eyes — A Vision,<br />
          A Story, A Journey
        </h1>
        <p className="text-china-gray text-sm md:text-base max-w-2xl mx-auto mb-8 font-light">
          A Beautiful Journey Through the Culture, History, and Innovation That Continue to Shape One of the World's Most Influential Civilizations
        </p>
        <button className="bg-gradient-to-r from-[#BCA776] to-[#D4C499] text-white text-xs md:text-sm font-bold py-3 px-8 rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300 tracking-wider uppercase">
          Explore More
        </button>
      </div>

      {/* Video Container */}
      <div className="relative w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl mb-8 group cursor-pointer">
        <img 
          src="https://picsum.photos/id/1011/1600/900" 
          alt="China Street Scene" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-2 border border-white/30 group-hover:scale-110 transition-transform">
            <Play fill="white" className="text-white ml-1" size={24} />
          </div>
          <span className="text-white text-xs font-medium tracking-wide">About China</span>
        </div>
      </div>

      {/* Music Player Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6 mb-24">
        <div className="flex-1">
          <h3 className="text-xl font-serif text-china-dark mb-1">Traditional Chinese Music</h3>
          <p className="text-china-gray text-sm font-light">
            Listen to traditional Chinese instrumental music featuring guzheng, erhu, and pipa
          </p>
        </div>
        <div className="w-full md:w-1/3 bg-gray-200 h-12 rounded-lg relative overflow-hidden">
             {/* Fake Audio Visualizer/Controls */}
             <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-gray-300"></div>
             <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-xs">
                 Audio Player Placeholder
             </div>
        </div>
      </div>

      {/* UNESCO Section Title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-serif text-china-dark">UNESCO World Heritage Sites in China</h2>
      </div>

      {/* UNESCO Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {UNESCO_SITES.map((site) => (
          <div key={site.id} className="group relative h-64 md:h-80 rounded-2xl overflow-hidden cursor-pointer">
            <img 
              src={site.imageUrl} 
              alt={site.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-center">
              <h3 className="text-white font-serif text-xl md:text-2xl mb-2">{site.title}</h3>
              <p className="text-gray-200 text-xs md:text-sm font-light leading-relaxed line-clamp-2">
                {site.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hero;