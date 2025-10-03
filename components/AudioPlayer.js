import React, { useState, useRef, useEffect } from 'react';

const AudioPlayer = ({ stepCaption, isPlaying, onPlayComplete, onTogglePlay }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [, setAudioUrl] = useState(null);
  const [error, setError] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef();

  useEffect(() => {
    if (stepCaption && isPlaying) {
      generateAndPlayAudio();
    } else if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [stepCaption, isPlaying]); // generateAndPlayAudio is defined inside component, dependency not needed

  const generateAndPlayAudio = async () => {
    if (!stepCaption) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: stepCaption }),
      });

      const data = await response.json();

      if (data.success) {
        if (data.audio_data) {
          // Create audio blob from base64
          const audioBlob = new Blob(
            [Uint8Array.from(atob(data.audio_data), c => c.charCodeAt(0))],
            { type: 'audio/mpeg' }
          );
          const url = URL.createObjectURL(audioBlob);
          setAudioUrl(url);
          
          // Play audio
          if (audioRef.current) {
            audioRef.current.src = url;
            audioRef.current.play();
          }
        } else {
          // Mock mode - use speech synthesis as fallback
          fallbackBrowserTTS();
        }
      } else {
        throw new Error(data.error || 'Failed to generate audio');
      }
    } catch (err) {
      console.error('TTS Error:', err);
      setError(err.message);
      // Fallback to browser speech synthesis
      fallbackBrowserTTS();
    } finally {
      setIsLoading(false);
    }
  };

  const fallbackBrowserTTS = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(stepCaption);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      
      utterance.onend = () => {
        if (onPlayComplete) onPlayComplete();
      };
      
      speechSynthesis.speak(utterance);
    } else {
      // Simulate audio duration for animation sync
      setTimeout(() => {
        if (onPlayComplete) onPlayComplete();
      }, stepCaption.length * 50); // Rough estimation
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleEnded = () => {
    setCurrentTime(0);
    if (onPlayComplete) {
      onPlayComplete();
    }
  };

  const togglePlayPause = () => {
    if (onTogglePlay) {
      onTogglePlay();
    }
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-red-500 rounded-lg flex items-center justify-center">
          <span className="text-white text-sm">🎵</span>
        </div>
        <h3 className="text-xl font-bold bg-gradient-to-r from-pink-600 to-red-600 bg-clip-text text-transparent">
          AI Voice Teacher
        </h3>
      </div>
      
      {/* Audio element */}
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        style={{ display: 'none' }}
      />
      
      {/* Current step caption */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-4 mb-6">
        <div className="text-sm text-purple-600 font-medium mb-3 flex items-center">
          <span className="mr-2">🗣️</span>
          What I&apos;m saying:
        </div>
        <div className="text-gray-800 leading-relaxed text-sm">
          {stepCaption || 'Click a step to hear what I have to say! 🎤'}
        </div>
      </div>
      
      {/* Audio controls */}
      <div className="space-y-4">
        {/* Play/Pause button */}
        <div className="flex items-center justify-center">
          <button
            onClick={togglePlayPause}
            disabled={!stepCaption || isLoading}
            className={`${
              isPlaying 
                ? 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600' 
                : 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600'
            } text-white font-bold py-4 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center space-x-3`}
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Loading...</span>
              </>
            ) : isPlaying ? (
              <>
                <PauseIcon />
                <span>Pause</span>
              </>
            ) : (
              <>
                <PlayIcon />
                <span>Play</span>
              </>
            )}
          </button>
        </div>
        
        {/* Progress bar */}
        {duration > 0 && (
          <div className="space-y-2">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-200"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
        )}
        
        {/* Error message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
            <strong>Audio Error:</strong> {error}
            <div className="mt-1 text-xs text-red-600">
              Using browser speech synthesis as fallback.
            </div>
          </div>
        )}
        
        {/* Audio status */}
        <div className="text-center text-sm text-gray-500">
          {isLoading && 'Generating audio...'}
          {!isLoading && !stepCaption && 'Select a step to play audio'}
          {!isLoading && stepCaption && !isPlaying && 'Ready to play'}
        </div>
      </div>
    </div>
  );
};

// Simple icon components
const PlayIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
  </svg>
);

const PauseIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
  </svg>
);

export default AudioPlayer;
