
import React, { useRef, useEffect } from 'react';
import { TranscriptionEntry, TranscriptionRole } from '../types';
import { UserIcon, ModelIcon } from './Icons';

interface ConversationProps {
  history: TranscriptionEntry[];
  currentInput: string;
  currentOutput: string;
}

const MessageBubble: React.FC<{ entry: TranscriptionEntry }> = ({ entry }) => {
  const isUser = entry.role === TranscriptionRole.USER;

  return (
    <div className={`flex items-start gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && <div className="w-8 h-8 flex-shrink-0 bg-teal-500 rounded-full flex items-center justify-center"><ModelIcon /></div>}
      <div
        className={`max-w-xl rounded-2xl px-4 py-3 text-white ${
          isUser
            ? 'bg-blue-600 rounded-br-none'
            : 'bg-gray-700 rounded-bl-none'
        }`}
      >
        <p className="text-sm leading-relaxed">{entry.text}</p>
      </div>
       {isUser && <div className="w-8 h-8 flex-shrink-0 bg-blue-600 rounded-full flex items-center justify-center"><UserIcon /></div>}
    </div>
  );
};

const TranscriptionPreview: React.FC<{ text: string, role: TranscriptionRole }> = ({ text, role }) => {
    if (!text) return null;
    const isUser = role === TranscriptionRole.USER;
    return (
        <div className={`flex items-start gap-4 ${isUser ? 'justify-end' : 'justify-start'} opacity-60`}>
          {!isUser && <div className="w-8 h-8 flex-shrink-0 bg-teal-500 rounded-full flex items-center justify-center"><ModelIcon /></div>}
          <div className={`max-w-xl rounded-2xl px-4 py-3 text-white ${
            isUser
                ? 'bg-blue-600 rounded-br-none'
                : 'bg-gray-700 rounded-bl-none'
            }`}>
              <p className="text-sm leading-relaxed italic">{text}</p>
          </div>
           {isUser && <div className="w-8 h-8 flex-shrink-0 bg-blue-600 rounded-full flex items-center justify-center"><UserIcon /></div>}
        </div>
    );
};

export const Conversation: React.FC<ConversationProps> = ({ history, currentInput, currentOutput }) => {
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, currentInput, currentOutput]);

  return (
    <div className="space-y-6">
      {history.map((entry, index) => (
        <MessageBubble key={index} entry={entry} />
      ))}
      <TranscriptionPreview text={currentInput} role={TranscriptionRole.USER} />
      <TranscriptionPreview text={currentOutput} role={TranscriptionRole.MODEL} />
      <div ref={endOfMessagesRef} />
    </div>
  );
};
