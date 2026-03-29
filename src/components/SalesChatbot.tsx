import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, User, Bot, Loader2, Calendar } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function SalesChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hello! I'm the Golden Maple Concierge. Are you thinking about a new patio or deck? I can help you with engineering questions or book a Secure Site Visit right here." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (manualInput?: string) => {
    const text = manualInput || input;
    if (!text.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: text };
    const updatedMessages = [...messages, userMessage];
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    console.log("Chatbot sending message to API...");

    try {
      const response = await fetch('/.netlify/functions/chat-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages.map(m => ({ role: m.role, content: m.content })) })
      });

      console.log("Chatbot received response status:", response.status);

      if (!response.ok) {
        const errData = await response.json();
        console.error("Chatbot API error data:", errData);
        throw new Error(errData.error || 'API Error');
      }

      // Handle response from Gemini
      const data = await response.json();
      console.log("Chatbot data received:", data);
      
      const assistantMessage = data.content;
      if (assistantMessage) {
        setMessages(prev => [...prev, { role: 'assistant', content: assistantMessage }]);
      } else {
        throw new Error('Unexpected response format: ' + JSON.stringify(data));
      }
    } catch (err: any) {
      console.error("Chatbot logic error:", err);
      setMessages(prev => [...prev, { role: 'assistant', content: `DEBUG ERROR: ${err.message}. Please check console.` }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-[350px] md:w-[400px] h-[500px] bg-neutral-900 border border-[#c5a059]/20 rounded-xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-neutral-800 p-4 border-b border-[#c5a059]/10 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#c5a059]/10 rounded-full flex items-center justify-center">
                  <Bot size={18} className="text-[#c5a059]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white leading-none">GM Concierge</h3>
                  <span className="text-[10px] text-[#c5a059] uppercase tracking-widest font-bold">Online</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-neutral-400 hover:text-[#c5a059] transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-neutral-900/50 text-white">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-lg text-sm ${
                    m.role === 'user' 
                      ? 'bg-[#c5a059] text-black rounded-tr-none font-medium' 
                      : 'bg-neutral-800 text-white border border-[#c5a059]/5 rounded-tl-none'
                  }`}>
                    {m.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start italic text-neutral-500 text-xs items-center gap-2">
                  <Loader2 size={12} className="animate-spin" />
                  Concierge is thinking...
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="px-4 py-2 flex gap-2 overflow-x-auto no-scrollbar bg-neutral-900/30">
              <button 
                onClick={() => handleSend("I want to book a site visit")}
                className="whitespace-nowrap px-3 py-1 bg-[#c5a059]/10 border border-[#c5a059]/20 rounded-full text-[10px] text-[#c5a059] uppercase tracking-wider hover:bg-[#c5a059]/20 transition-all flex items-center gap-2"
              >
                <Calendar size={10} />
                Book Site Visit
              </button>
              <button 
                onClick={() => handleSend("How deep do you dig?")}
                className="whitespace-nowrap px-3 py-1 bg-neutral-800 border border-neutral-700 rounded-full text-[10px] text-neutral-400 uppercase tracking-wider hover:border-[#c5a059]/20 transition-all"
              >
                Engineering Standard
              </button>
            </div>

            {/* Input */}
            <div className="p-4 bg-neutral-800 border-t border-[#c5a059]/10">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask about your project..."
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSend()}
                  className="flex-1 bg-neutral-900 border border-[#c5a059]/10 rounded-lg px-4 py-2 text-sm text-white outline-none focus:border-[#c5a059] transition-all"
                />
                <button 
                  onClick={() => handleSend()}
                  disabled={isLoading}
                  className="bg-[#c5a059] text-black p-2 rounded-lg hover:bg-[#c5a059]/80 transition-all disabled:opacity-50"
                >
                  <Send size={18} />
                </button>
              </div>
              <p className="text-[9px] text-neutral-500 mt-2 text-center uppercase tracking-tighter">
                *Pricing is estimated and subject to site consultation.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-[#c5a059] text-black rounded-full flex items-center justify-center shadow-xl border-2 border-neutral-900 hover:shadow-[#c5a059]/20 transition-all"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>
    </div>
  );
}
