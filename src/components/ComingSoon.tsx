import React, { useState } from 'react';
import TVStatic from './TVStatic';
import SoundEffects from './SoundEffects';

interface ComingSoonProps {
  onBack: () => void;
}

const ComingSoon: React.FC<ComingSoonProps> = ({ onBack }) => {
  const [pressedBack, setPressedBack] = useState(false);
  const { playHoverSound, playClickSound } = SoundEffects({});

  const handleBackClick = () => {
    setPressedBack(true);
    playClickSound();
    setTimeout(() => {
      setPressedBack(false);
      onBack();
    }, 200);
  };

  const handleBackHover = () => {
    playHoverSound();
  };

  return (
    <div className="coming-soon-page">
      <TVStatic />
      
      <div className="content-container">
        <div className="coming-soon-title">
          COMING SOON
        </div>
        
        <div className="back-button-section">
          <button 
            className={`back-btn ${pressedBack ? 'pressed' : ''}`}
            onClick={handleBackClick}
            onMouseEnter={handleBackHover}
          >
            &lt; BACK
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;