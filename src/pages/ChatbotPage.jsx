import React, { useState } from 'react';
import { chatbotApi } from '../services/api';

const ChatbotPage = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! I\'m your AI Health Assistant. I\'m here to help you with questions about Thalassemia, diet, care, and support. How can I assist you today?',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    try {
      // Use the real chatbot API
      const response = await chatbotApi.sendMessage(inputMessage);
      
      const botResponse = {
        id: messages.length + 2,
        type: 'bot',
        content: response,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      console.error('Error getting chatbot response:', error);
      
      const errorResponse = {
        id: messages.length + 2,
        type: 'bot',
        content: 'I\'m having trouble connecting right now. Please try again later or contact our support team.',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200">
      <div className="max-w-6xl mx-auto px-8">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row items-center justify-between py-16 gap-12">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-5xl font-extrabold mb-6 bg-primary-gradient bg-clip-text text-transparent">AI Health Assistant</h1>
            <p className="text-xl text-gray-600">Your intelligent companion for Thalassemia support and guidance</p>
          </div>
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="absolute inset-0 bg-primary-gradient rounded-full animate-pulse opacity-30"></div>
              <div className="w-32 h-32 bg-primary-gradient rounded-full flex items-center justify-center text-5xl relative z-10">🤖</div>
            </div>
          </div>
        </div>

        {/* Chat Interface */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 max-w-4xl mx-auto">
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${message.type === 'bot' ? 'bg-primary-gradient' : 'bg-gray-300'} text-white`}>
                  {message.type === 'bot' ? '🤖' : '👤'}
                </div>
                <div className={`flex flex-col ${message.type === 'user' ? 'items-end' : 'items-start'} max-w-[80%]`}>
                  <div className={`px-4 py-3 rounded-2xl ${message.type === 'bot' ? 'bg-gray-100 text-gray-800' : 'bg-primary-gradient text-white'} shadow-sm`}>
                    {message.content}
                  </div>
                  <div className="text-xs text-gray-500 mt-1 px-2">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-primary-gradient text-white">🤖</div>
                <div className="flex flex-col items-start">
                  <div className="px-4 py-3 rounded-2xl bg-gray-100 text-gray-800 shadow-sm">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
                      <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:0.1s]"></span>
                      <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Section */}
          <div className="border-t border-gray-200 p-6">
            <div className="flex gap-4">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about Thalassemia, diet, care, or support..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 resize-none"
                rows="1"
                disabled={isTyping}
              />
              <button 
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className="px-6 py-3 bg-primary-gradient text-white rounded-lg hover:translate-y-[-2px] hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22,2 15,22 11,13 2,9"></polygon>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">Quick Questions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button 
              onClick={() => setInputMessage("What should I know about diet for Thalassemia?")}
              className="p-4 bg-white rounded-lg shadow-md border border-gray-100 hover:translate-y-[-2px] hover:shadow-lg transition-all duration-300 text-left disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              disabled={isTyping}
            >
              <div className="text-2xl mb-2">💊</div>
              <div className="font-semibold text-gray-800">Diet & Nutrition</div>
            </button>
            <button 
              onClick={() => setInputMessage("What are the treatment options?")}
              className="p-4 bg-white rounded-lg shadow-md border border-gray-100 hover:translate-y-[-2px] hover:shadow-lg transition-all duration-300 text-left disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              disabled={isTyping}
            >
              <div className="text-2xl mb-2">🏥</div>
              <div className="font-semibold text-gray-800">Treatment Options</div>
            </button>
            <button 
              onClick={() => setInputMessage("What symptoms should I watch for?")}
              className="p-4 bg-white rounded-lg shadow-md border border-gray-100 hover:translate-y-[-2px] hover:shadow-lg transition-all duration-300 text-left disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              disabled={isTyping}
            >
              <div className="text-2xl mb-2">⚠️</div>
              <div className="font-semibold text-gray-800">Symptoms</div>
            </button>
            <button 
              onClick={() => setInputMessage("Where can I find support?")}
              className="p-4 bg-white rounded-lg shadow-md border border-gray-100 hover:translate-y-[-2px] hover:shadow-lg transition-all duration-300 text-left disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              disabled={isTyping}
            >
              <div className="text-2xl mb-2">🤝</div>
              <div className="font-semibold text-gray-800">Support Groups</div>
            </button>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-16">
          <h2 className="text-3xl font-bold text-center mb-12 bg-primary-gradient bg-clip-text text-transparent">How I Can Help You</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 transition-all duration-300 hover:translate-y-[-4px] hover:shadow-xl text-center group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">📚</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Educational Resources</h3>
              <p className="text-gray-600">Get comprehensive information about Thalassemia, its types, and management strategies.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 transition-all duration-300 hover:translate-y-[-4px] hover:shadow-xl text-center group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">🍎</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Dietary Guidance</h3>
              <p className="text-gray-600">Receive personalized dietary recommendations and nutrition tips for better health.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 transition-all duration-300 hover:translate-y-[-4px] hover:shadow-xl text-center group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">💡</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Lifestyle Tips</h3>
              <p className="text-gray-600">Learn about lifestyle modifications and daily practices for managing your condition.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 transition-all duration-300 hover:translate-y-[-4px] hover:shadow-xl text-center group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">🔗</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Resource Connections</h3>
              <p className="text-gray-600">Find support groups, healthcare providers, and community resources in your area.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatbotPage;