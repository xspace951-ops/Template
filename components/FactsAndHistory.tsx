import React, { useState } from 'react';
import { QUICK_FACTS, DYNASTIES } from '../constants';

const FactsAndHistory: React.FC = () => {
  const [selectedDynastyId, setSelectedDynastyId] = useState<string>(DYNASTIES[0].id);
  const currentDynasty = DYNASTIES.find(d => d.id === selectedDynastyId) || DYNASTIES[0];

  return (
    <section className="w-full bg-white py-24 border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Quick Facts Section */}
        <div className="mb-24">
          <h2 className="text-3xl md:text-4xl font-serif text-china-dark text-center mb-12">
            Quick Facts About China
          </h2>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Header Row */}
            <div className="bg-[#DBCFA8] px-6 py-4 flex justify-between items-center">
              <span className="font-serif font-bold text-china-dark text-lg w-1/2">Category</span>
              <span className="font-serif font-bold text-china-dark text-lg w-1/2">Details</span>
            </div>
            
            {/* Data Rows */}
            <div className="divide-y divide-gray-100">
              {QUICK_FACTS.map((fact, index) => (
                <div key={index} className="flex px-6 py-4 hover:bg-gray-50 transition-colors">
                  <span className="text-china-dark font-medium w-1/2 text-sm md:text-base">{fact.category}</span>
                  <span className="text-china-gray font-light w-1/2 text-sm md:text-base">{fact.details}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Historical Journey Section */}
        <div>
          <h2 className="text-3xl md:text-4xl font-serif text-china-dark text-center mb-12">
            China's Historical Journey
          </h2>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Timeline Selection (Left) */}
            <div className="w-full md:w-1/3 flex flex-col space-y-2">
              {DYNASTIES.map((dynasty) => (
                <button
                  key={dynasty.id}
                  onClick={() => setSelectedDynastyId(dynasty.id)}
                  className={`px-6 py-3 rounded-lg text-left text-sm transition-all duration-300 ${
                    selectedDynastyId === dynasty.id
                      ? 'bg-[#EFE8D5] text-[#917E4C] font-semibold translate-x-2'
                      : 'bg-transparent text-china-dark hover:bg-gray-50'
                  }`}
                >
                  {dynasty.period}
                </button>
              ))}
            </div>

            {/* Dynasty Detail Card (Right) */}
            <div className="w-full md:w-2/3">
              <div className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm h-full min-h-[200px] flex flex-col justify-center transition-all duration-500">
                <h3 className="text-2xl font-serif text-china-dark mb-4">
                  {currentDynasty.name}
                </h3>
                <p className="text-china-gray leading-relaxed font-light">
                  {currentDynasty.description}
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FactsAndHistory;