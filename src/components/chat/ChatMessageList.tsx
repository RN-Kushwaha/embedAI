"use client";

import { useEffect, useRef } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Message } from '@/lib/types';
import { ChatMessage } from './ChatMessage';
import { TypingIndicator } from './TypingIndicator';

type ChatMessageListProps = {
  messages: Message[];
  isLoading: boolean;
};

export function ChatMessageList({ messages, isLoading }: ChatMessageListProps) {
  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={scrollEndRef} />
      </div>
    </ScrollArea>
  );
}
