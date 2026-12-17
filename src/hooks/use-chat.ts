"use client";

import { useState, useEffect, useCallback } from 'react';
import type { Message } from '@/lib/types';
import { chatConfig } from '@/lib/config';
import { getContextAwareResponse } from '@/ai/flows/context-aware-responses';
import { useToast } from '@/hooks/use-toast';

const LOCAL_STORAGE_KEY = 'embedai-chat-history';

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedMessages = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedMessages) {
        setMessages(JSON.parse(storedMessages));
      } else {
        setMessages([
          {
            id: 'init',
            sender: 'ai',
            text: chatConfig.welcomeMessage || "Hello! How can I assist you?",
          },
        ]);
      }
    } catch (error) {
      console.error("Failed to load messages from localStorage", error);
      setMessages([
          {
            id: 'init-error',
            sender: 'ai',
            text: chatConfig.welcomeMessage || "Hello! How can I assist you?",
          },
        ]);
    } finally {
        setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if(messages.length === 0) return;
    try {
      if (messages.length > 1 || (messages.length === 1 && messages[0].id !== 'init')) {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(messages));
      }
    } catch (error) {
      console.error("Failed to save messages to localStorage", error);
    }
  }, [messages]);

  const sendMessage = useCallback(async (text: string) => {
    if (isLoading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      sender: 'user',
      text,
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    const context = messages
      .map(m => `${m.sender === 'user' ? 'User' : 'AI'}: ${m.text}`)
      .join('\n');

    try {
      const aiResponse = await getContextAwareResponse({
        query: text,
        context: context,
      });

      if (!aiResponse || !aiResponse.response) {
        throw new Error('AI did not return a response.');
      }
      
      const aiMessage: Message = {
        id: crypto.randomUUID(),
        sender: 'ai',
        text: aiResponse.response,
      };

      setMessages(prev => [...prev, aiMessage]);

    } catch (error) {
      console.error("Error getting AI response:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Sorry, I couldn't get a response. Please try again.",
      });
       const errorMessage: Message = {
        id: crypto.randomUUID(),
        sender: 'ai',
        text: "I'm having trouble connecting right now. Please try again in a moment.",
      };
      setMessages(prev => [...prev, errorMessage]);

    } finally {
      setIsLoading(false);
    }
  }, [messages, isLoading, toast]);
  
  return { messages, sendMessage, isLoading: isLoading && messages.length > 0 };
}
