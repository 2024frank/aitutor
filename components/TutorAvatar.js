import React, { useState, useEffect, useRef } from 'react';

const TutorAvatar = ({ isPlaying, stepCaption }) => {
  const [mouthState, setMouthState] = useState('neutral'); // 'neutral', 'open', 'speaking'
  const [eyeState, setEyeState] = useState('open');
  const [isPointing, setIsPointing] = useState(false);
  const blinkInterval = useRef();
  const speechInterval = useRef();

  // Blinking animation
  useEffect(() => {
    const startBlinking = () => {
      blinkInterval.current = setInterval(() => {
        setEyeState('closed');
        setTimeout(() => setEyeState('open'), 150);
      }, 2000 + Math.random() * 3000); // Random blinking every 2-5 seconds
    };

    startBlinking();
    return () => clearInterval(blinkInterval.current);
  }, []);

  // Speaking animation
  useEffect(() => {
    if (isPlaying && stepCaption) {
      setMouthState('speaking');
      setIsPointing(true);
      
      // Simulate mouth movement during speech
      speechInterval.current = setInterval(() => {
        setMouthState(prev => prev === 'open' ? 'speaking' : 'open');
      }, 200);

      // Stop animation after estimated speech duration
      const speechDuration = stepCaption.length * 50; // Rough estimate
      setTimeout(() => {
        setMouthState('neutral');
        setIsPointing(false);
        clearInterval(speechInterval.current);
      }, speechDuration);
    } else {
      setMouthState('neutral');
      setIsPointing(false);
      clearInterval(speechInterval.current);
    }

    return () => clearInterval(speechInterval.current);
  }, [isPlaying, stepCaption]);

  const getMouthPath = () => {
    switch (mouthState) {
      case 'open':
        return 'M30 40 Q35 45 40 40'; // Open mouth
      case 'speaking':
        return 'M32 40 Q35 43 38 40'; // Speaking mouth
      default:
        return 'M32 40 Q35 42 38 40'; // Neutral smile
    }
  };

  const getEyePath = () => {
    return eyeState === 'closed' 
      ? 'M25 28 L30 28 M40 28 L45 28' // Closed eyes (lines)
      : 'M27.5 28 A2.5 2.5 0 1 0 27.5 28 M42.5 28 A2.5 2.5 0 1 0 42.5 28'; // Open eyes (circles)
  };

  return (
    <div className="w-40 h-40">
      {/* Colorful animated avatar */}
      <div className={`relative w-full h-full transition-all duration-300 ${isPlaying ? 'transform scale-110 rotate-2' : ''}`}>
        {/* Glowing ring when speaking */}
        {isPlaying && (
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-pulse opacity-50 blur-xl"></div>
        )}
        
        <div className="relative w-full h-full bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 rounded-3xl border-4 border-white shadow-2xl overflow-hidden">
          {/* Avatar SVG */}
          <svg 
            width="128" 
            height="128" 
            viewBox="0 0 70 70" 
            className="w-full h-full"
          >
            {/* Face */}
            <circle cx="35" cy="35" r="30" fill="#FFE4B5" stroke="#DEB887" strokeWidth="2"/>
            
            {/* Hair */}
            <path d="M10 25 Q35 5 60 25 Q55 15 35 10 Q15 15 10 25" fill="#8B4513"/>
            
            {/* Eyes */}
            <g stroke="#333" strokeWidth="2" fill="none">
              <path d={getEyePath()}/>
            </g>
            
            {/* Eyebrows */}
            <path d="M22 22 Q27.5 20 33 22" stroke="#8B4513" strokeWidth="2" fill="none"/>
            <path d="M37 22 Q42.5 20 48 22" stroke="#8B4513" strokeWidth="2" fill="none"/>
            
            {/* Nose */}
            <circle cx="35" cy="33" r="1.5" fill="#DEB887"/>
            
            {/* Mouth */}
            <path d={getMouthPath()} stroke="#D2691E" strokeWidth="2" fill="none"/>
            
            {/* Pointing hand (when speaking) */}
            {isPointing && (
              <g transform="translate(55, 45)">
                <path d="M0 0 L8 -3 L10 -1 L8 1 L0 3 Z" fill="#FFE4B5" stroke="#DEB887" strokeWidth="1"/>
                <circle cx="2" cy="1.5" r="1" fill="#FFE4B5"/>
              </g>
            )}
          </svg>
          
          {/* Glasses for extra professor look */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg width="50" height="20" viewBox="0 0 50 20" className="opacity-80">
              <circle cx="12" cy="10" r="8" fill="none" stroke="#4A5568" strokeWidth="2"/>
              <circle cx="38" cy="10" r="8" fill="none" stroke="#4A5568" strokeWidth="2"/>
              <path d="M20 10 L30 10" stroke="#4A5568" strokeWidth="2"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorAvatar;
