import { useState, useRef, useEffect } from 'react';
import { ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import axios from 'axios';
import { API_URLS } from '../../config';

const CHAT_API_URL = API_URLS.chat;

export interface ChatMessage {
  role: 'assistant' | 'user';
  content: string;
  action?: string;
  isError?: boolean;
}

export function useAIChat() {
  const router = useRouter();
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: "Welcome to Sanad! 👋 I'm **Sanad AI**, how can I help you or your family today?",
    },
  ]);

  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 200);
  }, [messages, isLoading]);

  const handleSendMessage = async (text?: string) => {
    const content = text || input.trim();
    if (!content || isLoading) return;

    if (!text) setInput('');

    const newUserMessage: ChatMessage = { role: 'user', content };
    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await axios.post(CHAT_API_URL, { messages: updatedMessages });
      const data = response.data;

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.reply, action: data.action },
      ]);
    } catch (error) {
      console.error('Chat Error:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: '⚠️ Connection lost. Please check your network and try again.',
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([messages[0]]);
  };

  return {
    router,
    input,
    setInput,
    isLoading,
    messages,
    scrollViewRef,
    handleSendMessage,
    handleClearChat,
  };
}
