import React from 'react';
import { Palette, Building, Utensils, Landmark } from 'lucide-react';
import { TREASURES } from '../constants';

const getIcon = (type: string) => {
  switch (type) {
    case 'art': return <Palette className="text-china-gold" size={24} />;
    case 'arch': return <Building className="text-china-gold" size={24} />;
    case 'food': return <Utensils className="text-china-gold" size={24} />;
    case 'fest': return <Landmark className="text-china-gold" size={24} />;
    default: return <Palette className="text-china-gold" size={24} />;
  }
};

const CulturalTreasures: React.FC = () => {
  return (
    <section className="w-full py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-serif text-china-dark text-center mb-16">
        Cultural Treasures
      </h2>

      <div className="space-y-24">
        {TREASURES.map((treasure, index) => {
          const isEven = index % 2 === 0;
          return (
            <div key={treasure.id} className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}>
              
              {/* Image Side */}
              <div className="w-full md:w-1/2">
                <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-lg group">
                  <img 
                    src={treasure.imageUrl} 
                    alt={treasure.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle overlay effect */}
                  <div className="absolute inset-0 bg-china-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full md:w-1/2">
                <div className="flex flex-col items-start">
                  <div className="w-12 h-12 rounded-full border border-china-gold flex items-center justify-center mb-6">
                    {getIcon(treasure.iconType)}
                  </div>
                  <h3 className="text-2xl font-serif text-china-dark mb-4">{treasure.title}</h3>
                  <p className="text-china-gray leading-relaxed font-light text-sm md:text-base">
                    {treasure.description}
                  </p>
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CulturalTreasures;