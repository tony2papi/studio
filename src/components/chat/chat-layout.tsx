'use client';

import { useState } from 'react';
import type { Message } from '@/lib/types';
import { ChatHeader } from './chat-header';
import { ChatMessages } from './chat-messages';
import { ChatInput } from './chat-input';
import { useToast } from '@/hooks/use-toast';

const WEBHOOK_URL = 'https://n8n-antony.31.220.88.80.sslip.io/webhook/MANTTO_CHATBOT';

export function ChatLayout() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: crypto.randomUUID(),
      role: 'bot',
      content: '¡Hola! Soy Maint-o-Bot. ¿En qué puedo ayudarte hoy?',
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  
  const handleSend = async (messageContent: string) => {
    if (isLoading || !messageContent.trim()) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: messageContent,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: messageContent }),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const botResponseData = await response.json();
      
      const firstItem = Array.isArray(botResponseData) ? botResponseData[0] : botResponseData;

      let botResponseText = 'No he podido entender la respuesta del servidor.';
      if (firstItem && typeof firstItem === 'object') {
        if (firstItem.text) botResponseText = firstItem.text;
        else if (firstItem.response) botResponseText = firstItem.response;
        else if (firstItem.message) botResponseText = firstItem.message;
        else botResponseText = JSON.stringify(firstItem);
      } else if (typeof botResponseData === 'string') {
        botResponseText = botResponseData;
      }
      
      const botMessage: Message = {
        id: crypto.randomUUID(),
        role: 'bot',
        content: botResponseText,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, botMessage]);

    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: 'Error de Conexión',
        description: 'No se pudo conectar con el chatbot. Por favor, inténtalo de nuevo más tarde.',
        variant: 'destructive',
      });
       const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: 'bot',
        content: "Lo siento, estoy teniendo problemas para conectarme. Por favor, intenta de nuevo en unos momentos.",
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const onSendMessage = () => {
    handleSend(input);
    setInput('');
  };

  return (
    <div className="relative flex h-full max-h-dvh flex-col">
      <ChatHeader />
      <div className="flex-1 overflow-hidden">
        <ChatMessages messages={messages} isLoading={isLoading} />
      </div>
      <ChatInput
        input={input}
        setInput={setInput}
        onSendMessage={onSendMessage}
        isLoading={isLoading}
      />
    </div>
  );
}
