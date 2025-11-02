import React, { useState, useEffect, useRef } from 'react';
import { User, SoilData } from '@/entities/all';
import { InvokeLLM } from '@/integrations/Core';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, Loader2, Sprout } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Markdown from 'react-markdown';

export default function ChatInterface() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [context, setContext] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const loadInitialContext = async () => {
      try {
        const user = await User.me();
        const soilTests = await SoilData.filter({ created_by: user.email }, '-test_date', 1);
        const soilData = soilTests.length > 0 ? soilTests[0] : null;

        setContext({ user, soilData });

        setMessages([{
          sender: 'ai',
          text: `Hello ${user.full_name}! I am your AI farming assistant. How can I help you today? You can ask me about crop choices, pest control, market prices, or anything related to your farm.`
        }]);

      } catch (error) {
        console.error("Failed to load user context for AI assistant", error);
        setMessages([{
          sender: 'ai',
          text: 'Hello! I am your AI farming assistant. How can I help you today?'
        }]);
      }
    };
    loadInitialContext();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const contextPrompt = `
        System context for AI assistant:
        You are an expert agronomist providing advice to a farmer.
        Your responses should be helpful, clear, and tailored to the farmer's specific situation.
        Use Markdown for formatting lists, bold text, etc.
        
        Farmer's Profile:
        - Name: ${context.user?.full_name}
        - Location: ${context.user?.location?.village}, ${context.user?.location?.district}, ${context.user?.location?.state}
        - Farm Size: ${context.user?.farm_size} acres
        
        Latest Soil Data:
        - pH: ${context.soilData?.ph_level}
        - Nitrogen: ${context.soilData?.nitrogen} mg/kg
        - Phosphorus: ${context.soilData?.phosphorus} mg/kg
        - Potassium: ${context.soilData?.potassium} mg/kg
        
        Farmer's Question: ${input}
      `;

      const aiResponse = await InvokeLLM({
        prompt: contextPrompt,
        add_context_from_internet: true
      });
      
      setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);

    } catch (error) {
      console.error("Error with AI assistant:", error);
      setMessages(prev => [...prev, { sender: 'ai', text: "I'm sorry, I encountered an error. Please try again." }]);
    }
    
    setLoading(false);
  };

  return (
    <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-green-200 h-full flex flex-col">
      <CardContent className="p-4 flex-grow overflow-y-auto">
        <div className="space-y-4">
          <AnimatePresence>
            {messages.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : ''}`}
              >
                {msg.sender === 'ai' && <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0"><Sprout className="w-5 h-5 text-white"/></div>}
                <div className={`max-w-md p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-blue-500 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>
                  <Markdown className="prose prose-sm">{msg.text}</Markdown>
                </div>
              </motion.div>
            ))}
            {loading && 
              <motion.div
                key="loading"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-end gap-2"
              >
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0"><Sprout className="w-5 h-5 text-white"/></div>
                <div className="max-w-md p-3 rounded-2xl bg-gray-200 text-gray-800 rounded-bl-none">
                  <Loader2 className="w-4 h-4 animate-spin"/>
                </div>
              </motion.div>
            }
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>
      </CardContent>
      <div className="p-4 border-t border-green-200">
        <div className="flex gap-2">
          <Input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !loading && handleSend()}
            placeholder="Ask about your farm..."
            disabled={loading}
          />
          <Button onClick={handleSend} disabled={loading || !input.trim()}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin"/> : <Send className="w-4 h-4"/>}
          </Button>
        </div>
      </div>
    </Card>
  );
}