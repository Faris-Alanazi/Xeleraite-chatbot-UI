import React, { useEffect, useRef } from 'react';
import type { ChatConfig, Message } from './types';

interface ChatMessagesProps {
  config: ChatConfig;
  messages: Message[];
}

const ChatMessages: React.FC<ChatMessagesProps> = ({ config, messages }) => {
  const endRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div style={{ backgroundColor: config.messages.background }} className="flex-1 p-4 overflow-y-auto">
      {messages.map(msg => (
        <div key={msg.id} className={`mb-2 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
          <div
            style={{
              backgroundColor: msg.sender === 'user' ? config.messages.userColor : config.messages.botColor,
              color: config.messages.textColor,
              padding: config.messages.padding,
              borderRadius: config.messages.borderRadius
            }}
            className="inline-block"
          >
            {msg.content}
          </div>
        </div>
      ))}
      <div ref={endRef} />
    </div>
  );
};

export default ChatMessages;
