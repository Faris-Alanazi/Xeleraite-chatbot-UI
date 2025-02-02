import React from 'react';
import type { ChatConfig } from './types';

interface ChatToggleProps {
  config: ChatConfig;
  isOpen: boolean;
  onClick: () => void;
}

const ChatToggle: React.FC<ChatToggleProps> = ({ config, isOpen, onClick }) => {
  return (
    <button
      onClick={onClick}
      style={{ backgroundColor: config.chatbot.headerColor }}
      className="fixed bottom-4 right-4 w-14 h-14 rounded-full shadow-lg flex items-center justify-center"
    >
      {isOpen ? 'X' : 'Chat'}
    </button>
  );
};

export default ChatToggle;
