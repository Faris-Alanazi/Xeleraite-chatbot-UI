import React, { useState, useEffect, useCallback } from 'react';
import ChatHeader from './ChatHeader';
import ChatMessages from './ChatMessages';
import ChatInput from './ChatInput';
import ChatFooter from './ChatFooter';
import ChatToggle from './ChatToggle';
import { defaultConfig } from './config';
import type { ChatConfig, Message } from './types';
import { useToast } from '@/hooks/use-toast';

interface ChatWidgetProps {
  config?: Partial<ChatConfig>;
}

const ChatWidget: React.FC<ChatWidgetProps> = ({ config: userConfig }) => {
  const config: ChatConfig = {
    ...defaultConfig,
    ...userConfig,
    chatbot: { ...defaultConfig.chatbot, ...userConfig?.chatbot },
    messages: { ...defaultConfig.messages, ...userConfig?.messages },
    input: { ...defaultConfig.input, ...userConfig?.input },
    dimensions: { ...defaultConfig.dimensions, ...userConfig?.dimensions },
    animations: { ...defaultConfig.animations, ...userConfig?.animations },
  };

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [showPopup, setShowPopup] = useState(false);
  const { toast } = useToast();

  // Prepopulate messages if provided
  useEffect(() => {
    if (config.preSendMessages && config.preSendMessages.length > 0) {
      const preMessages: Message[] = config.preSendMessages.map((content, index) => ({
        id: `pre-${index}`,
        content,
        sender: 'bot',
        timestamp: Date.now() + index,
      }));
      setMessages(preMessages);
    }
  }, [config.preSendMessages]);

  // Show popup after delay if enabled
  useEffect(() => {
    if (config.popupMessage?.enabled) {
      const timer = setTimeout(
        () => setShowPopup(true),
        (config.popupMessage.delay || 5) * 1000
      );
      return () => clearTimeout(timer);
    }
  }, [config.popupMessage]);

  const handleSendMessage = useCallback(
    async (content: string) => {
      if (!content.trim()) return;

      const userMsg: Message = {
        id: Date.now().toString(),
        content,
        sender: 'user',
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, userMsg]);

      try {
        const response = await fetch(
          `https://your-backend-url/webhook/chatbot-message?message=${encodeURIComponent(content)}&userId=${encodeURIComponent(config.uuid)}`,
          { method: 'POST' }
        );
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        const botMsg: Message = {
          id: (Date.now() + 1).toString(),
          content: data.response || data.output || 'Sorry, I could not process your request.',
          sender: 'bot',
          timestamp: Date.now() + 1,
        };
        setMessages((prev) => [...prev, botMsg]);
      } catch (error) {
        toast({
          title: "Error",
          description: "There was an error sending your message. Please try again.",
          variant: "destructive",
        });
      }
    },
    [config.uuid, toast]
  );

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <ChatToggle config={config} isOpen={isOpen} onClick={() => setIsOpen(prev => !prev)} />
      {config.popupMessage?.enabled && showPopup && !isOpen && (
        <div
          className="fixed bottom-20 right-4 p-4 rounded-lg shadow-lg animate-fade-in max-w-[250px] z-50"
          style={{
            backgroundColor: config.popupMessage.backgroundColor,
            color: config.popupMessage.textColor,
          }}
        >
          {config.popupMessage.text}
        </div>
      )}
      {isOpen && (
        <div
          className="fixed bottom-20 right-4 bg-white rounded-lg shadow-xl z-50 flex flex-col overflow-hidden"
          style={{
            width: config.dimensions.width,
            height: config.dimensions.height,
          }}
        >
          <ChatHeader config={config} onClose={() => setIsOpen(false)} />
          <ChatMessages config={config} messages={messages} />
          <ChatInput config={config} onSendMessage={handleSendMessage} />
          <ChatFooter config={config} />
        </div>
      )}
    </div>
  );
};

export default ChatWidget;
