
import React from 'react';
import { SessionState } from '../types';
import { MicIcon, StopIcon } from './Icons';

interface ControlsProps {
  sessionState: SessionState;
  onStart: () => void;
  onStop: () => void;
}

const getStatusInfo = (state: SessionState): { text: string; color: string; pulse: boolean } => {
  switch (state) {
    case SessionState.IDLE:
      return { text: 'Click the microphone to start', color: 'bg-blue-600 hover:bg-blue-700', pulse: false };
    case SessionState.CONNECTING:
      return { text: 'Connecting...', color: 'bg-yellow-500', pulse: true };
    case SessionState.CONNECTED:
      return { text: 'Listening... Click to stop', color: 'bg-red-600 hover:bg-red-700', pulse: true };
    case SessionState.ERROR:
      return { text: 'An error occurred. Please try again.', color: 'bg-gray-500', pulse: false };
    default:
      return { text: '', color: 'bg-gray-500', pulse: false };
  }
};

export const Controls: React.FC<ControlsProps> = ({ sessionState, onStart, onStop }) => {
  const { text, color, pulse } = getStatusInfo(sessionState);
  const isConnected = sessionState === SessionState.CONNECTED;
  
  const handleClick = () => {
    if (sessionState === SessionState.IDLE || sessionState === SessionState.ERROR) {
      onStart();
    } else {
      onStop();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <button
        onClick={handleClick}
        disabled={sessionState === SessionState.CONNECTING}
        className={`w-16 h-16 rounded-full flex items-center justify-center text-white transition-all duration-300 transform focus:outline-none focus:ring-4 focus:ring-opacity-50 ${color} ${sessionState === SessionState.CONNECTING ? 'cursor-not-allowed' : 'hover:scale-105'}`}
      >
        {pulse && <div className={`absolute w-16 h-16 rounded-full ${color} animate-ping`}></div>}
        <div className="relative">
          {isConnected ? <StopIcon /> : <MicIcon />}
        </div>
      </button>
      <p className="text-sm text-gray-300 h-5">{text}</p>
    </div>
  );
};
