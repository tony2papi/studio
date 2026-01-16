'use client';

import { useRef, useEffect } from 'react';
import type { Message } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatMessage } from './chat-message';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar } from '@/components/ui/avatar';
import { Bot } from 'lucide-react';

interface ChatMessagesProps {
  messages: Message[];
  isLoading: boolean;
}

export function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isLoading]);

  return (
    <ScrollArea className="h-full" viewportRef={scrollAreaRef}>
      <div className="p-4 md:p-6">
        <div className="flex flex-col gap-4">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
          {isLoading && (
            <div className="flex items-end gap-2">
              <Avatar className="h-8 w-8">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-secondary">
                  <Bot className="h-5 w-5 text-secondary-foreground" />
                </div>
              </Avatar>
              <div className="flex flex-col gap-2 rounded-lg bg-card p-3 shadow-sm" style={{ maxWidth: '75%' }}>
                 <Skeleton className="h-3 w-12 rounded-full" />
                 <Skeleton className="h-3 w-48 rounded-full" />
                 <Skeleton className="h-3 w-32 rounded-full" />
              </div>
            </div>
          )}
        </div>
      </div>
    </ScrollArea>
  );
}
