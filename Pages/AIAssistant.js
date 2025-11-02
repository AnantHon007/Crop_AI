import React from "react";
import { MessageCircle } from "lucide-react";

import ChatInterface from "../components/assistant/ChatInterface";

export default function AIAssistantPage() {
  return (
    <div className="p-4 md:p-6 bg-gradient-to-br from-green-50 to-emerald-50 min-h-full h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-green-800 flex items-center gap-2">
          <MessageCircle className="w-8 h-8" />
          AI Farming Assistant
        </h1>
        <p className="text-green-600 mt-1">Your personal expert for any farming questions.</p>
      </div>
      
      <div className="flex-grow">
        <ChatInterface />
      </div>
    </div>
  );
}