import React, { useState } from 'react';
import type { ChatConfig } from './types';

interface ChatInputProps {
  config: ChatConfig;
  onSendMessage: (message: string) => void;
}

const ChatInput: React.FC<ChatInputProps> = ({ config, onSendMessage }) => {
  const [message, setMessage] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border-t">
      <div className="flex">
        <input
          type="text"
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder={config.input.placeholder}
          style={{
            backgroundColor: config.input.inputFieldColor,
            color: config.input.textColor,
          }}
          className="flex-1 p-2 border rounded-l"
        />
        <button type="submit" style={{ backgroundColor: config.input.sendButtonColor }} className="p-2 rounded-r">
          <img src={config.input.sendButtonIcon} alt="Send" className="w-5 h-5" />
        </button>
      </div>
    </form>
  );
};

export default ChatInput;
