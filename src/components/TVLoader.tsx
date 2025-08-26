import React, { useState, useEffect } from 'react';

interface TVLoaderProps {
  onLoadComplete: () => void;
}

const TVLoader: React.FC<TVLoaderProps> = ({ onLoadComplete }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [showStatic, setShowStatic] = useState(true);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setShowStatic(false);
    }, 2000);

    const timer2 = setTimeout(() => {
      setIsLoading(false);
      onLoadComplete();
    }, 3000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onLoadComplete]);

  if (!isLoading) return null;

  return (
    <div className="tv-loader">
      <div className="tv-frame">
        <div className="tv-screen">
          {showStatic ? (
            <div className="tv-static-loader">
              <div className="static-noise"></div>
              <div className="loading-text">LOADING...</div>
            </div>
          ) : (
            <div className="tv-turning-on">
              <div className="horizontal-line"></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TVLoader;