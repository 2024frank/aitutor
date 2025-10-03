import React from 'react';

const StepList = ({ steps, currentStepIndex, onStepSelect, isPlaying }) => {
  const handleStepClick = (index) => {
    if (onStepSelect) {
      onStepSelect(index);
    }
  };

  const getStepStatus = (index) => {
    if (index === currentStepIndex && isPlaying) return 'playing';
    if (index === currentStepIndex) return 'current';
    if (index < currentStepIndex) return 'completed';
    return 'pending';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'playing':
        return <PlayingIcon />;
      case 'current':
        return <CurrentIcon />;
      case 'completed':
        return <CompletedIcon />;
      default:
        return <PendingIcon />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'playing':
        return 'border-blue-500 bg-blue-50';
      case 'current':
        return 'border-blue-300 bg-blue-25';
      case 'completed':
        return 'border-green-300 bg-green-50';
      default:
        return 'border-gray-200 bg-white';
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm">📋</span>
          </div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Solution Steps
          </h2>
        </div>
        <div className="text-sm text-purple-600 font-medium">
          {steps ? `${steps.length} steps` : 'Ready to learn'}
        </div>
      </div>
      
      {!steps || steps.length === 0 ? (
        <div className="text-center py-12">
          <div className="mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto">
              <span className="text-4xl">🤖</span>
            </div>
          </div>
          <p className="text-lg font-medium text-gray-700 mb-2">Ready to solve problems!</p>
          <p className="text-sm text-gray-500">Enter a math problem above to see step-by-step solutions</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {steps.map((step, index) => {
            const status = getStepStatus(index);
            return (
              <div
                key={index}
                onClick={() => handleStepClick(index)}
                className={`step-card cursor-pointer ${getStatusColor(status)} transition-all duration-200 hover:shadow-md`}
              >
                <div className="flex items-start space-x-3">
                  {/* Step number and status icon */}
                  <div className="flex-shrink-0 mt-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-gray-600">
                        {index + 1}
                      </span>
                      {getStatusIcon(status)}
                    </div>
                  </div>
                  
                  {/* Step content */}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-gray-800 leading-relaxed">
                      {step.caption}
                    </div>
                    
                    {/* Math notation preview */}
                    {step.handwrite && (
                      <div className="mt-2 text-xs font-mono text-gray-600 bg-gray-100 rounded px-2 py-1">
                        {step.handwrite}
                      </div>
                    )}
                    
                    {/* Duration indicator */}
                    <div className="mt-2 text-xs text-gray-500">
                      ~{Math.ceil((step.pauseMs || 3000) / 1000)}s
                    </div>
                  </div>
                </div>
                
                {/* Current step indicator */}
                {status === 'current' && (
                  <div className="mt-2 text-xs text-blue-600 font-medium">
                    → Click to play this step
                  </div>
                )}
                
                {status === 'playing' && (
                  <div className="mt-2 text-xs text-blue-600 font-medium flex items-center">
                    <div className="animate-pulse w-2 h-2 bg-blue-600 rounded-full mr-2"></div>
                    Now playing...
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
      
      {/* Navigation controls */}
      {steps && steps.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex justify-between">
            <button
              onClick={() => handleStepClick(Math.max(0, currentStepIndex - 1))}
              disabled={currentStepIndex <= 0}
              className="btn-secondary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ← Previous
            </button>
            
            <span className="text-sm text-gray-600 self-center">
              Step {currentStepIndex + 1} of {steps.length}
            </span>
            
            <button
              onClick={() => handleStepClick(Math.min(steps.length - 1, currentStepIndex + 1))}
              disabled={currentStepIndex >= steps.length - 1}
              className="btn-secondary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Icon components (removed unused BookIcon)

const PlayingIcon = () => (
  <div className="w-4 h-4 text-blue-600">
    <div className="animate-spin rounded-full h-full w-full border-b-2 border-current"></div>
  </div>
);

const CurrentIcon = () => (
  <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-blue-200"></div>
);

const CompletedIcon = () => (
  <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

const PendingIcon = () => (
  <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
);

export default StepList;


