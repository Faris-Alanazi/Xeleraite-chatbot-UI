import React from 'react';
import type { ChatConfig } from './types';

interface ChatHeaderProps {
  config: ChatConfig;
  onClose: () => void;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ config, onClose }) => {
  return (
    <div style={{ backgroundColor: config.chatbot.headerColor }} className="p-4 flex items-center justify-between">
      <div className="flex items-center">
        <img src={config.chatbot.avatar} alt="Avatar" className="w-10 h-10 rounded-full" />
        <div className="ml-3">
          <h3 style={{ color: config.chatbot.nameColor, fontSize: config.chatbot.nameSize }} className="font-bold">{config.chatbot.name}</h3>
          <p style={{ color: config.chatbot.descColor, fontSize: config.chatbot.descSize }}>{config.chatbot.description}</p>
        </div>
      </div>
      <button onClick={onClose} className="p-2">X</button>
    </div>
  );
};

export default ChatHeader;
