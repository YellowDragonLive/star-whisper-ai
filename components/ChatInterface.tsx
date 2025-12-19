import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, ChatMessage } from '../types';
import { createChatSession } from '../services/geminiService';
import { Send, User, Bot, Loader2 } from 'lucide-react';
import { Chat, GenerateContentResponse } from '@google/genai';
import { motion, AnimatePresence } from 'framer-motion';

interface ChatInterfaceProps {
  userProfile: UserProfile;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ userProfile }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      content: `你好，${userProfile.name}。我是星辰灵犀。我已阅读了你的星盘，你的太阳落在${userProfile.sunSign}。有什么困惑想要问我吗？`,
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initChat = async () => {
        chatSessionRef.current = await createChatSession(userProfile);
    };
    initChat();
  }, [userProfile]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !chatSessionRef.current || isStreaming) return;

    const userMsg: ChatMessage = {
        id: Date.now().toString(),
        role: 'user',
        content: input,
        timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsStreaming(true);

    try {
        const result = await chatSessionRef.current.sendMessageStream({ message: input });
        
        const botMsgId = (Date.now() + 1).toString();
        let fullResponse = "";
        
        // Optimistic update for bot message container
        setMessages(prev => [...prev, {
            id: botMsgId,
            role: 'model',
            content: '',
            timestamp: Date.now()
        }]);

        for await (const chunk of result) {
            const c = chunk as GenerateContentResponse;
            const text = c.text || "";
            fullResponse += text;
            
            setMessages(prev => prev.map(msg => 
                msg.id === botMsgId ? { ...msg, content: fullResponse } : msg
            ));
        }

    } catch (error) {
        console.error("Chat error", error);
        setMessages(prev => [...prev, {
            id: Date.now().toString(),
            role: 'model',
            content: "抱歉，星象连接中断了，请稍后再试。",
            timestamp: Date.now()
        }]);
    } finally {
        setIsStreaming(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-2rem)] md:h-screen max-w-4xl mx-auto">
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
            <AnimatePresence initial={false}>
                {messages.map((msg) => (
                    <motion.div 
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                    >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                            msg.role === 'user' ? 'bg-indigo-600' : 'bg-purple-600'
                        }`}>
                            {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                        </div>
                        <div className={`max-w-[80%] rounded-2xl p-4 leading-relaxed whitespace-pre-wrap ${
                            msg.role === 'user' 
                                ? 'bg-indigo-600 text-white rounded-tr-none' 
                                : 'bg-slate-800/80 text-slate-200 border border-slate-700/50 rounded-tl-none'
                        }`}>
                            {msg.content}
                            {msg.role === 'model' && msg.content === '' && (
                                <span className="animate-pulse">...</span>
                            )}
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
            <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-slate-900/80 border-t border-slate-800 backdrop-blur-sm">
            <div className="relative flex items-center max-w-3xl mx-auto">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="问问星象关于你的困惑..."
                    disabled={isStreaming}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl py-4 pl-4 pr-12 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all disabled:opacity-50"
                />
                <button 
                    onClick={handleSend}
                    disabled={!input.trim() || isStreaming}
                    className="absolute right-2 p-2 rounded-lg bg-purple-600 text-white hover:bg-purple-500 disabled:bg-slate-700 disabled:text-slate-500 transition-colors"
                >
                    {isStreaming ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
                </button>
            </div>
            <p className="text-center text-xs text-slate-600 mt-2">
                AI 生成内容仅供娱乐参考，请相信科学与自我意志。
            </p>
        </div>
    </div>
  );
};