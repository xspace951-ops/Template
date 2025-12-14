import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FactsAndHistory from './components/FactsAndHistory';
import CulturalTreasures from './components/CulturalTreasures';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-china-bg">
      <Header />
      <main className="flex-grow">
        <Hero />
        <FactsAndHistory />
        <CulturalTreasures />
      </main>
      <Footer />
    </div>
  );
}

export default App;