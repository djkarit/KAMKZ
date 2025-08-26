import React, { useState } from 'react';
import TVStatic from './TVStatic';

interface ComingSoonProps {
  onBack: () => void;
}

const ComingSoon: React.FC<ComingSoonProps> = ({ onBack }) => {
  const [pressedBack, setPressedBack] = useState(false);

  const handleBackClick = () => {
    setPressedBack(true);
    setTimeout(() => {
      setPressedBack(false);
      onBack();
    }, 200);
  };

  const handleBackHover = () => {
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