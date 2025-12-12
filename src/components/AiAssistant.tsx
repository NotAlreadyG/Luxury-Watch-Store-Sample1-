import React, { useState, useRef, useEffect } from 'react';
import { X, MessageCircle, HelpCircle, Send, Loader2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { FAQS } from '../constants';

export const AiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Welcome to BrandName Concierge. How may we assist you with your timepiece journey today?",
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  // Simulated FAQ matching logic to avoid API calls
  const getSimulatedResponse = async (text: string): Promise<string> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const lowerText = text.toLowerCase();
        
        if (lowerText.includes('authentic') || lowerText.includes('real') || lowerText.includes('fake')) {
          resolve("Absolutely. We are an authorized dealer for every brand we carry. Every timepiece comes with its original box, papers, and manufacturer warranty.");
        } else if (lowerText.includes('warranty') || lowerText.includes('guarantee')) {
          resolve("We provide a comprehensive 5-year international warranty on all our timepieces, covering movement defects and workmanship.");
        } else if (lowerText.includes('ship') || lowerText.includes('delivery') || lowerText.includes('track')) {
          resolve("Yes, we offer complimentary insured shipping worldwide via DHL Express. All shipments are fully trackable.");
        } else if (lowerText.includes('return') || lowerText.includes('refund') || lowerText.includes('back')) {
          resolve("We accept returns within 30 days of delivery, provided the watch is unworn, in its original condition, and with all tags attached.");
        } else if (lowerText.includes('finance') || lowerText.includes('payment') || lowerText.includes('credit')) {
          resolve("Yes, we partner with major providers to offer interest-free financing plans for up to 24 months.");
        } else if (lowerText.includes('price') || lowerText.includes('cost')) {
          resolve("Our timepieces range from $2,100 to $45,000 depending on the model and complications. You can view full pricing in our Collection section.");
        } else if (lowerText.includes('hello') || lowerText.includes('hi')) {
           resolve("Hello! I am the BrandName Concierge. Please let me know if you have any questions about our collection or services.");
        } else {
          resolve("Thank you for your inquiry. To ensure we provide the most accurate information regarding this specific request, please contact our boutique directly or visit our FAQ section.");
        }
      }, 1000); // Simulate network delay
    });
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: text
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Use local logic instead of API
      const responseText = await getSimulatedResponse(text);
      
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-40 p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 ${
          isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
        } bg-brand-accent text-white flex items-center justify-center border-2 border-white/20`}
      >
        <MessageCircle size={24} />
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-6 right-6 z-50 w-full sm:w-[400px] bg-white rounded-lg shadow-2xl flex flex-col transition-all duration-300 transform origin-bottom-right border border-gray-100 overflow-hidden ${
          isOpen 
            ? 'scale-100 opacity-100 translate-y-0' 
            : 'scale-90 opacity-0 translate-y-10 pointer-events-none'
        }`}
        style={{ height: '600px', maxHeight: '80vh' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 bg-slate-900 text-white">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-brand-accent/20 flex items-center justify-center border border-brand-accent/50">
              <HelpCircle size={20} className="text-brand-accent" />
            </div>
            <div>
              <h3 className="font-serif font-medium text-lg tracking-wide">BrandName Support</h3>
              <p className="text-xs text-gray-400 uppercase tracking-wider">Virtual Concierge</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-5 bg-gray-50 space-y-6">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-lg px-5 py-4 text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user'
                    ? 'bg-slate-900 text-white rounded-br-none'
                    : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          
          {isLoading && (
             <div className="flex justify-start">
               <div className="bg-white border border-gray-100 rounded-lg rounded-bl-none px-4 py-3 shadow-sm flex items-center space-x-2">
                 <Loader2 size={16} className="animate-spin text-brand-accent" />
                 <span className="text-xs text-gray-400">BrandName is thinking...</span>
               </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-100">
            {/* Suggested Questions */}
            {messages.length < 2 && (
              <div className="mb-4">
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 px-1">Suggested</p>
                 <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {FAQS.slice(0, 3).map((faq, idx) => (
                        <button 
                            key={idx}
                            onClick={() => handleSendMessage(faq.question)}
                            className="flex-shrink-0 bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs px-3 py-2 rounded-full border border-gray-200 transition-colors whitespace-nowrap"
                        >
                            {faq.question}
                        </button>
                    ))}
                 </div>
              </div>
            )}

            <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about our timepieces..."
                  className="flex-1 bg-gray-50 border-gray-200 rounded-full px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all placeholder-gray-400"
                  disabled={isLoading}
                />
                <button
                  onClick={() => handleSendMessage(inputValue)}
                  disabled={!inputValue.trim() || isLoading}
                  className="bg-brand-accent text-white p-2.5 rounded-full hover:bg-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
                </button>
            </div>
        </div>
      </div>
    </>
  );
};