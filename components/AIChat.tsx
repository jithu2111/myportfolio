'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatMessage } from '../types';
import { streamGeminiResponse } from '../services/geminiService';

const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'init', role: 'model', text: "Hi! I'm the AI assistant for this portfolio. Ask me anything about the developer's skills or projects!" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userText = inputValue;
    setInputValue('');
    setIsLoading(true);

    const newUserMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: userText
    };

    const aiPlaceholderId = (Date.now() + 1).toString();
    const aiPlaceholderMsg: ChatMessage = {
      id: aiPlaceholderId,
      role: 'model',
      text: '',
      isStreaming: true
    };

    setMessages(prev => [...prev, newUserMsg, aiPlaceholderMsg]);

    try {
        const history = messages.map(m => ({
            role: m.role,
            parts: [{ text: m.text }]
        }));

        const stream = await streamGeminiResponse(history, userText);
        let fullText = '';
        for await (const chunk of stream) {
            fullText += chunk;
            setMessages(prev => prev.map(msg =>
                msg.id === aiPlaceholderId
                ? { ...msg, text: fullText }
                : msg
            ));
        }
        setMessages(prev => prev.map(msg =>
            msg.id === aiPlaceholderId
            ? { ...msg, isStreaming: false }
            : msg
        ));

    } catch (error) {
        setMessages(prev => prev.map(msg =>
            msg.id === aiPlaceholderId
            ? { ...msg, text: "Connection interrupted.", isStreaming: false }
            : msg
        ));
    } finally {
        setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4 w-[350px] sm:w-[400px] h-[500px] bg-white border-2 border-dark shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col"
          >
            {/* Header */}
            <div className="p-4 bg-dark border-b border-dark flex justify-between items-center text-white">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-accent" />
                <span className="font-display font-bold uppercase tracking-widest text-sm">AI Assistant</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/70 hover:text-accent transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-surface-50">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-4 text-sm font-medium ${
                      msg.role === 'user'
                        ? 'bg-accent text-white'
                        : 'bg-white border border-secondary/20 text-dark'
                    }`}
                  >
                    {msg.text}
                    {msg.isStreaming && (
                      <span className="inline-block w-1.5 h-4 ml-1 align-middle bg-dark animate-pulse"/>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-secondary/10">
              <div className="flex items-center gap-2 border-2 border-dark px-3 py-2 focus-within:border-accent transition-colors">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type command..."
                  className="flex-1 bg-transparent text-sm text-dark focus:outline-none placeholder-secondary/50 font-medium"
                  disabled={isLoading}
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !inputValue.trim()}
                  className={`p-2 transition-all ${
                    isLoading || !inputValue.trim()
                    ? 'text-secondary/30'
                    : 'text-dark hover:text-accent'
                  }`}
                >
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="group relative flex items-center justify-center w-16 h-16 bg-dark border-2 border-white shadow-xl text-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {isOpen ? (
          <X className="w-6 h-6 relative z-10" />
        ) : (
          <MessageSquare className="w-6 h-6 relative z-10" />
        )}
      </motion.button>
    </div>
  );
};

export default AIChat;