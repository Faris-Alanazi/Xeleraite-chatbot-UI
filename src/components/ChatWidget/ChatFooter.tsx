import React from 'react';
import type { ChatConfig } from './types';

interface ChatFooterProps {
  config: ChatConfig;
}

const ChatFooter: React.FC<ChatFooterProps> = ({ config }) => {
  return (
    <div style={{ backgroundColor: config.chatbot.footerColor }} className="p-2 text-center">
      <small>Powered by ChatWidget</small>
    </div>
  );
};

export default ChatFooter;
