import React, { useState } from 'react';
import TVStatic from './TVStatic';
import SoundEffects from './SoundEffects';

interface RetroHomepageProps {
  onPressStart: () => void;
}

const RetroHomepage: React.FC<RetroHomepageProps> = ({ onPressStart }) => {
  const [pressedStart, setPressedStart] = useState(false);
  const { playHoverSound, playClickSound } = SoundEffects({});

  const handlePressStart = () => {
    setPressedStart(true);
    playClickSound();
    setTimeout(() => {
      setPressedStart(false);
      onPressStart();
    }, 200);
  };

  const handleStartHover = () => {
    playHoverSound();
  };

  return (
    <div className="retro-homepage">
      <TVStatic />
      
      <div className="content-container">
        <div className="main-title">
          KAMKZ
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