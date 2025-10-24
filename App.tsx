
import React from 'react';
import { Conversation } from './components/Conversation';
import { Controls } from './components/Controls';
import { useLiveSession } from './hooks/useLiveSession';

const App: React.FC = () => {
  const {
    sessionState,
    startSession,
    stopSession,
    transcriptionHistory,
    currentInputTranscription,
    currentOutputTranscription,
  } = useLiveSession();

  return (
    <div
      className="w-full h-screen flex flex-col bg-cover bg-center text-white"
      style={{ 
        backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.pexels.com/photos/3889694/pexels-photo-3889694.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')",
        backgroundColor: '#022c43' 
      }}
    >
      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <Conversation
          history={transcriptionHistory}
          currentInput={currentInputTranscription}
          currentOutput={currentOutputTranscription}
        />
      </main>

      <footer className="p-4 md:p-6 border-t border-white/10">
        <Controls
          sessionState={sessionState}
          onStart={startSession}
          onStop={stopSession}
        />
      </footer>
    </div>
  );
};

export default App;