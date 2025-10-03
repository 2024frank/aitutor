import React, { useState, useEffect, useRef } from 'react';

const Whiteboard = ({ currentStep, isPlaying, onAnimationComplete }) => {
  const [animatedText, setAnimatedText] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  const [pencilPosition, setPencilPosition] = useState({ x: 50, y: 50 });
  const stageRef = useRef();
  const animationRef = useRef();

  useEffect(() => {
    if (currentStep && isPlaying) {
      startAnimation();
    } else {
      stopAnimation();
    }

    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current);
      }
    };
  }, [currentStep, isPlaying]); // startAnimation and stopAnimation are defined inside component

  const startAnimation = () => {
    if (!currentStep || !currentStep.handwrite) return;

    setIsAnimating(true);
    setAnimatedText('');
    
    const text = currentStep.handwrite;
    const totalDuration = currentStep.pauseMs || 3000;
    const charDelay = totalDuration / text.length;

    let charIndex = 0;
    
    const animateChar = () => {
      if (charIndex < text.length) {
        setAnimatedText(text.substring(0, charIndex + 1));
        
        // Update pencil position (simulate writing movement)
        const progress = charIndex / text.length;
        setPencilPosition({
          x: 50 + progress * 300,
          y: 50 + Math.sin(progress * Math.PI * 2) * 20
        });
        
        charIndex++;
        animationRef.current = setTimeout(animateChar, charDelay);
      } else {
        setIsAnimating(false);
        if (onAnimationComplete) {
          onAnimationComplete();
        }
      }
    };

    animateChar();
  };

  const stopAnimation = () => {
    if (animationRef.current) {
      clearTimeout(animationRef.current);
    }
    setIsAnimating(false);
    
    // Show complete text when stopped
    if (currentStep && currentStep.handwrite) {
      setAnimatedText(currentStep.handwrite);
    }
  };

  const clearBoard = () => {
    setAnimatedText('');
    setPencilPosition({ x: 50, y: 50 });
  };

  return (
    <div className="h-full w-full relative bg-white flex items-center justify-center p-12">
      
      {/* Simple CSS-based whiteboard for cleaner rendering */}
      <div className="w-full h-full relative">
        {currentStep && (
          <div className="handwriting-display">
            <div 
              className="text-4xl font-handwriting text-gray-800 leading-relaxed"
              style={{ 
                fontFamily: 'Caveat, cursive',
                fontWeight: 600,
                whiteSpace: 'pre-wrap',
                animation: isAnimating ? 'fadeIn 0.5s ease-in' : 'none'
              }}
            >
              {animatedText || currentStep.handwrite}
            </div>
            
            {/* Status indicator */}
            {isAnimating && (
              <div className="absolute top-4 right-4 flex items-center space-x-2 text-blue-600">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                <span className="text-sm">Writing...</span>
              </div>
            )}
          </div>
        )}
        
        {!currentStep && (
          <div className="flex items-center justify-center h-full text-gray-400">
            <div className="text-center">
              <div className="text-6xl mb-4">✏️</div>
              <div className="text-lg">Ready to solve problems</div>
              <div className="text-sm mt-2">Enter a question to get started</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Simple LaTeX renderer (basic implementation)
const renderLatex = (latex) => {
  // This is a simplified LaTeX renderer for demo purposes
  // In production, you'd use KaTeX or MathJax properly
  return latex
    .replace(/\\int/g, '∫')
    .replace(/\\frac{([^}]+)}{([^}]+)}/g, '<sup>$1</sup>⁄<sub>$2</sub>')
    .replace(/\^{([^}]+)}/g, '<sup>$1</sup>')
    .replace(/\^(\w)/g, '<sup>$1</sup>')
    .replace(/_(\w)/g, '<sub>$1</sub>')
    .replace(/\\text{([^}]+)}/g, '$1')
    .replace(/\\,/g, ' ')
    .replace(/\\\\/g, '<br>');
};

export default Whiteboard;
