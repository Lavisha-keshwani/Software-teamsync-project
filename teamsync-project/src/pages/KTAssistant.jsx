import React, { useState, useRef, useEffect } from 'react';
import { Send, Settings, HelpCircle, User, ChevronLeft, ChevronRight, Upload, FileText, BookOpen, MessageSquare, Zap } from 'lucide-react';

const KTAssistant = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: "Hello! I'm your KT Assistant. I'm here to help you with any questions about our team, tools, or processes. How can I assist you today?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [activeTab, setActiveTab] = useState('Chats');
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [plugins, setPlugins] = useState({
    'Enable Internal Search': true,
    'Enable External Docs': false,
    'Suggest Similar Tasks': true
  });
  const [chatSessions] = useState([
    { id: 1, title: "Project Overview Discussion", lastMessage: "What tools are used...", time: "2m ago" },
    { id: 2, title: "Deployment Process", lastMessage: "How to deploy to staging...", time: "1h ago" },
    { id: 3, title: "Team Structure", lastMessage: "Who should I contact for...", time: "Yesterday" }
  ]);

  const messagesEndRef = useRef(null);

  const suggestedQueries = [
    {
      title: "What does this project do?",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop",
      description: "Get an overview of our current projects and their objectives"
    },
    {
      title: "Explain the deployment process",
      image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=300&h=200&fit=crop",
      description: "Learn about our CI/CD pipeline and deployment workflow"
    },
    {
      title: "List tools used in TeamSync",
      image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=300&h=200&fit=crop",
      description: "Discover the development tools and technologies we use"
    }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newUserMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newUserMessage]);
    setInputValue('');

    // Simulate assistant response
    setTimeout(() => {
      const responses = [
        "Based on our internal documentation, I can help you with that. Our TeamSync project is a collaborative platform that enables seamless knowledge transfer and onboarding for new team members.",
        "The deployment process follows a standard CI/CD pipeline. We use GitHub Actions for automated testing, Docker for containerization, and deploy to AWS using Terraform for infrastructure management.",
        "Our tech stack includes React for frontend, Node.js for backend, PostgreSQL for database, Redis for caching, and various AWS services for cloud infrastructure.",
        "I'd be happy to elaborate on that. Could you specify which aspect you'd like me to focus on? I can provide more detailed information about any particular area."
      ];

      const assistantResponse = {
        id: messages.length + 2,
        type: 'assistant',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantResponse]);
    }, 1000);
  };

  const handleSuggestedQuery = (query) => {
    setInputValue(query);
  };

  const nextCard = () => {
    setCurrentCardIndex((prev) => (prev + 1) % suggestedQueries.length);
  };

  const prevCard = () => {
    setCurrentCardIndex((prev) => (prev - 1 + suggestedQueries.length) % suggestedQueries.length);
  };

  const togglePlugin = (pluginName) => {
    setPlugins(prev => ({
      ...prev,
      [pluginName]: !prev[pluginName]
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <MessageSquare className="text-blue-600" size={24} />
            </div>
            <div className="text-center">
              <h1 className="text-2xl font-bold">KT Assistant</h1>
              <p className="text-blue-100 text-sm">Your AI-powered onboarding companion</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors">
              <Settings size={20} />
            </button>
            <button className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors">
              <HelpCircle size={20} />
            </button>
            <button className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors">
              <User size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex gap-6 h-[calc(100vh-180px)]">
          {/* Left Column - Main Chat Area */}
          <div className="flex-1 flex flex-col">
            {/* Suggested Queries Carousel */}
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Suggested Queries</h2>
              <div className="relative">
                <div className="overflow-hidden rounded-xl">
                  <div className="flex transition-transform duration-300 ease-in-out" 
                       style={{ transform: `translateX(-${currentCardIndex * 100}%)` }}>
                    {suggestedQueries.map((query, index) => (
                      <div key={index} className="w-full flex-shrink-0">
                        <div 
                          className="bg-white rounded-xl shadow-lg p-6 cursor-pointer hover:shadow-xl transition-shadow"
                          onClick={() => handleSuggestedQuery(query.title)}
                        >
                          <div className="flex items-center space-x-4">
                            <img 
                              src={query.image} 
                              alt={query.title}
                              className="w-16 h-16 rounded-lg object-cover"
                            />
                            <div>
                              <h3 className="text-lg font-semibold text-gray-800 mb-2">{query.title}</h3>
                              <p className="text-gray-600 text-sm">{query.description}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <button 
                  onClick={prevCard}
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50"
                >
                  <ChevronLeft size={20} />
                </button>
                <button 
                  onClick={nextCard}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 bg-white rounded-xl shadow-lg flex flex-col">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((message) => (
                  <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                      message.type === 'user' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      <p className="text-sm">{message.content}</p>
                      <p className={`text-xs mt-2 ${
                        message.type === 'user' ? 'text-blue-100' : 'text-gray-500'
                      }`}>
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="border-t p-4">
                <div className="flex space-x-4">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask me anything about the team, tools, or processes..."
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center"
                  >
                    <Send size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="w-80 flex flex-col space-y-6">
            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-lg">
              <div className="flex border-b">
                {['Chats', 'Plugins'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-3 px-4 text-sm font-medium ${
                      activeTab === tab
                        ? 'text-blue-600 border-b-2 border-blue-600'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              
              <div className="p-4">
                {activeTab === 'Chats' && (
                  <div className="space-y-3">
                    {chatSessions.map((session) => (
                      <div key={session.id} className="p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                        <h4 className="font-medium text-gray-800 text-sm mb-1">{session.title}</h4>
                        <p className="text-gray-600 text-xs truncate">{session.lastMessage}</p>
                        <p className="text-gray-400 text-xs mt-1">{session.time}</p>
                      </div>
                    ))}
                  </div>
                )}
                
                {activeTab === 'Plugins' && (
                  <div className="space-y-4">
                    {Object.entries(plugins).map(([name, enabled]) => (
                      <div key={name} className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">{name}</span>
                        <button
                          onClick={() => togglePlugin(name)}
                          className={`w-12 h-6 rounded-full transition-colors ${
                            enabled ? 'bg-blue-600' : 'bg-gray-300'
                          }`}
                        >
                          <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
                            enabled ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full flex items-center space-x-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                  <Upload size={16} className="text-gray-600" />
                  <span className="text-sm text-gray-700">Upload KT Document</span>
                </button>
                <button className="w-full flex items-center space-x-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                  <FileText size={16} className="text-gray-600" />
                  <span className="text-sm text-gray-700">Summarize Notes</span>
                </button>
                <button className="w-full flex items-center space-x-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                  <BookOpen size={16} className="text-gray-600" />
                  <span className="text-sm text-gray-700">Suggest Reading</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KTAssistant;