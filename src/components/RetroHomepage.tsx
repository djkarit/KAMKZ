import React, { useState } from 'react';
import TVStatic from './TVStatic';

interface RetroHomepageProps {
  onPressStart: () => void;
}

const RetroHomepage: React.FC<RetroHomepageProps> = ({ onPressStart }) => {
  const [pressedStart, setPressedStart] = useState(false);

  const handlePressStart = () => {
    setPressedStart(true);
    setTimeout(() => {
      setPressedStart(false);
      onPressStart();
    }, 200);
  };

  const handleStartHover = () => {
  };

  return (
    <div className="retro-homepage">
      <TVStatic />
      
      <div className="content-container">
        <div className="main-title">
          <img src="/images/KAMKZ LOGO.png" alt="KAMKZ logo" />
        </div>
        
        <div className="press-start-section">
          <button 
            className={`press-start-btn ${pressedStart ? 'pressed' : ''}`}
            onClick={handlePressStart}
            onMouseEnter={handleStartHover}
                > 
            &gt; PRESS START
          </button>
        </div>
        
        <div className="copyright">
          © 2025 KAMKZ
        </div>
      </div>
    </div>
  );
};

export default RetroHomepage;