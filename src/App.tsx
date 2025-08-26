import React, { useState, useEffect, useRef } from 'react';
import TVLoader from './components/TVLoader';
import RetroHomepage from './components/RetroHomepage';
import TVStatic from './components/TVStatic';
import ComingSoon from './components/ComingSoon';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'coming-soon'>('home');
 
  const handleLoadComplete = () => {
    setIsLoaded(true);
  };
 
  const handlePressStart = () => {
    setCurrentPage('coming-soon');
  };
 
  const handleBack = () => {
    setCurrentPage('home');
  };
 
  return (
    <div className="app">
      {!isLoaded && <TVLoader onLoadComplete={handleLoadComplete} />}
      {isLoaded && currentPage === 'home' && <RetroHomepage onPressStart={handlePressStart} />}
      {isLoaded && currentPage === 'coming-soon' && <ComingSoon onBack={handleBack} />}
      <TVStatic />
    </div>
  );
}
export default App;