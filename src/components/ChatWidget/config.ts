import type { ChatConfig } from './types';

export const defaultConfig: ChatConfig = {
  uuid: '',
  language: 'ltr',
  chatbot: {
    avatar: 'https://via.placeholder.com/40',
    name: 'Chat Bot',
    description: 'Your friendly assistant',
    headerColor: '#333333',
    footerColor: '#333333',
    nameColor: '#007bff',
    nameSize: '1.5rem',
    descColor: '#666666',
    descSize: '1rem',
    messageSize: '1rem',
    externalIcon: ''
  },
  messages: {
    userColor: '#f8fafc',
    botColor: '#f8fafc',
    background: '#1e2e41',
    textColor: '#1A1A1A',
    padding: '12px',
    borderRadius: '10px'
  },
  input: {
    placeholder: 'Type your message...',
    sendButtonColor: '#7bb4d0',
    sendButtonIcon: 'https://via.placeholder.com/20',
    inputFieldColor: '#FAFAFA',
    textColor: '#1A1A1A'
  },
  preSendMessages: [
    'Hello! How can I help you today?'
  ],
  popupMessage: {
    enabled: true,
    text: 'Need help? Chat with us!',
    textColor: '#FFFFFF',
    backgroundColor: '#7bb4d0',
    delay: 5
  },
  dimensions: {
    width: '380px',
    height: '600px'
  },
  animations: {
    smoothTransitions: true,
    dynamicResizing: true
  }
};
