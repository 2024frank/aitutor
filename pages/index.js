import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Whiteboard from '../components/Whiteboard';
import AudioPlayer from '../components/AudioPlayer';
import StepList from '../components/StepList';
import TutorAvatar from '../components/TutorAvatar';

export default function Dashboard() {
  const [problem, setProblem] = useState('∫ x² dx');
  const [steps, setSteps] = useState(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load demo problem on mount
  useEffect(() => {
    if (problem === '∫ x² dx') {
      solveProblem();
    }
  }, []); // solveProblem is defined inside component, only run on mount

  const solveProblem = async () => {
    if (!problem.trim()) {
      setError('Please enter a problem to solve');
      return;
    }

    setIsLoading(true);
    setError(null);
    setSteps(null);
    setCurrentStepIndex(0);
    setIsPlaying(false);

    try {
      const response = await fetch('/api/solve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ problem }),
      });

      const data = await response.json();

      if (data.success) {
        setSteps(data.steps);
        setCurrentStepIndex(0);
      } else {
        throw new Error(data.error || 'Failed to solve problem');
      }
    } catch (err) {
      console.error('Error solving problem:', err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStepSelect = (index) => {
    setCurrentStepIndex(index);
    setIsPlaying(false);
  };

  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
  };

  const handlePlayComplete = () => {
    setIsPlaying(false);
    // Auto-advance to next step if available
    if (currentStepIndex < steps.length - 1) {
      setTimeout(() => {
        setCurrentStepIndex(currentStepIndex + 1);
      }, 500);
    }
  };

  const handleAnimationComplete = () => {
    // Animation completed, keep audio playing if it's still playing
  };

  const currentStep = steps && steps[currentStepIndex] ? steps[currentStepIndex] : null;

  return (
    <>
      <Head>
        <title>AI Tutor Dashboard</title>
        <meta name="description" content="Interactive AI-powered tutoring with visual and audio explanations" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        {/* Colorful Header */}
        <header className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 shadow-lg">
          <div className="px-6 py-5">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-md">
                <span className="text-2xl">🎓</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">AI Tutor Dashboard</h1>
                <p className="text-purple-100 text-sm">Your Personal Learning Companion</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Dashboard Layout - 3 Panel Design */}
        <main className="flex" style={{ height: 'calc(100vh - 4rem)' }}>
          
          {/* Left Panel - Slides Navigation */}
          <div className="w-64 bg-gradient-to-b from-white to-blue-50 border-r-2 border-blue-200 flex flex-col shadow-lg">
            <div className="p-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white">
              <div className="flex items-center space-x-2">
                <span className="text-xl">📚</span>
                <h2 className="font-bold text-lg">Solution Steps</h2>
              </div>
              {steps && steps.length > 0 && (
                <div className="mt-2 text-blue-100 text-xs">
                  {currentStepIndex + 1} of {steps.length} steps
                </div>
              )}
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {!steps || steps.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-sm">No slides yet</div>
                  <div className="text-xs mt-1">Enter a problem to get started</div>
                </div>
              ) : (
                steps.map((step, index) => (
                  <div
                    key={index}
                    onClick={() => handleStepSelect(index)}
                    className={`cursor-pointer p-3 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                      index === currentStepIndex 
                        ? 'bg-gradient-to-r from-blue-100 to-purple-100 border-blue-400 shadow-lg' 
                        : 'bg-white border-gray-200 hover:bg-blue-50 hover:border-blue-300 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center mb-2">
                      <div className="w-16 h-12 bg-gray-200 rounded mr-3 flex-shrink-0 flex items-center justify-center">
                        <div className="w-12 h-8 bg-white rounded shadow-sm flex items-center justify-center">
                          <div className="text-xs text-gray-400">📄</div>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900">
                          Slide {index + 1}
                        </div>
                        <div className="text-xs text-gray-500 truncate">
                          {step.handwrite}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Center Panel - Whiteboard */}
          <div className="flex-1 bg-gradient-to-br from-white to-purple-50 flex flex-col">
            <div className="flex-1 p-6">
              <div className="h-full bg-gradient-to-br from-white via-blue-50 to-purple-50 rounded-2xl border-2 border-purple-200 relative overflow-hidden shadow-2xl">
                <div className="absolute top-4 left-4 flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md">
                  <span className="text-xl">✏️</span>
                  <span className="text-sm font-medium text-gray-700">Live Writing...</span>
                </div>
                <Whiteboard
                  currentStep={currentStep}
                  isPlaying={isPlaying}
                  onAnimationComplete={handleAnimationComplete}
                />
              </div>
            </div>
          </div>

          {/* Right Panel - Controls */}
          <div className="w-80 bg-gradient-to-b from-white to-pink-50 border-l-2 border-pink-200 flex flex-col shadow-lg">
            <div className="p-6 bg-gradient-to-r from-pink-500 to-purple-500 text-white">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-xl">🎯</span>
                <h3 className="font-bold text-lg">Ask Me Anything!</h3>
              </div>
              <p className="text-pink-100 text-xs">Get step-by-step explanations</p>
            </div>
            
            <div className="p-6 space-y-4">
              
              {/* Input Section */}
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  📝 Your Question
                </label>
                <textarea
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                  placeholder="Ask me anything... math, physics, economics..."
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:ring-4 focus:ring-purple-300 focus:border-purple-400 text-gray-900 resize-none h-24 shadow-sm"
                  onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && !isLoading && solveProblem()}
                />
              </div>

              {/* Start Session Button */}
              <button
                onClick={solveProblem}
                disabled={isLoading || !problem.trim()}
                className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Thinking...
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <span className="mr-2">🚀</span>
                    Start Session
                  </div>
                )}
              </button>

              {/* Error display */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
                  <strong>Error:</strong> {error}
                </div>
              )}
              
            </div>

            {/* Audio Controls */}
            <div className="flex-1 p-6 pt-4">
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 shadow-inner">
                <div className="text-center mb-4">
                  <div className="text-sm font-medium text-purple-700 mb-2">🎵 Voice Controls</div>
                </div>
                
                <div className="space-y-4">
                  
                  {/* Play/Pause Button */}
                  <div className="flex justify-center">
                    <button
                      onClick={handlePlayToggle}
                      disabled={!currentStep}
                      className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg ${
                        isPlaying 
                          ? 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600' 
                          : 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600'
                      } disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
                    >
                      {isPlaying ? (
                        <div className="w-6 h-6 flex items-center justify-center">
                          <div className="w-2 h-5 bg-white mr-1 rounded"></div>
                          <div className="w-2 h-5 bg-white rounded"></div>
                        </div>
                      ) : (
                        <div className="w-0 h-0" style={{
                          borderLeft: '8px solid white',
                          borderTop: '6px solid transparent',
                          borderBottom: '6px solid transparent',
                          marginLeft: '2px'
                        }}></div>
                      )}
                    </button>
                  </div>

                  {/* Status text */}
                  <div className="text-center">
                    <div className={`text-sm font-medium ${isPlaying ? 'text-red-600' : 'text-green-600'}`}>
                      {isPlaying ? '⏸ Playing...' : '▶ Ready to Play'}
                    </div>
                  </div>

                  {/* Volume Control */}
                  <div className="flex justify-center">
                    <button className="p-3 rounded-xl bg-white hover:bg-purple-50 transition-colors shadow-md">
                      <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.617.816L4.833 14H2a1 1 0 01-1-1V7a1 1 0 011-1h2.833l3.55-2.816a1 1 0 01.617-.108zM12 5a1 1 0 011.414 0A6.98 6.98 0 0116 12a6.98 6.98 0 01-2.586 7 1 1 0 11-1.414-1.414A4.98 4.98 0 0014 12a4.98 4.98 0 00-2-5.586A1 1 0 0112 5z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Tutor Avatar positioned in bottom right of right panel */}
        <div className="fixed bottom-6 right-6 z-50">
          <TutorAvatar 
            isPlaying={isPlaying}
            stepCaption={currentStep ? currentStep.caption : null}
          />
        </div>
      </div>
    </>
  );
}
