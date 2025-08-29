import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles, Search, ChefHat, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { useNavigate } from 'react-router-dom';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

interface AISearchAssistantProps {
  onSearch?: (query: string) => void;
}

const AISearchAssistant: React.FC<AISearchAssistantProps> = ({ onSearch }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: "Hi! I'm your Istakbal food assistant. I can help you find dishes, recommend meals, or answer questions about our menu. What are you craving today?",
      timestamp: new Date(),
      suggestions: ['Show me popular dishes', 'Find vegetarian options', 'What\'s good for dinner?', 'Search for biryani']
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickResponses = {
    greetings: ['hi', 'hello', 'hey', 'good morning', 'good evening'],
    menu: ['menu', 'what do you have', 'show menu', 'what dishes'],
    popular: ['popular', 'trending', 'bestseller', 'recommend', 'suggestion'],
    vegetarian: ['veg', 'vegetarian', 'vegan', 'no meat'],
    spicy: ['spicy', 'hot food', 'chili', 'pepper'],
    sweet: ['dessert', 'sweet', 'ice cream', 'cake'],
    healthy: ['healthy', 'diet', 'low calorie', 'nutrition'],
    fast: ['quick', 'fast delivery', 'fast food', '15 minutes'],
    budget: ['cheap', 'budget', 'affordable', 'under 100'],
    dinner: ['dinner', 'evening meal', 'night food'],
    lunch: ['lunch', 'afternoon meal'],
    breakfast: ['breakfast', 'morning meal']
  };

  const foodDatabase = {
    'butter chicken': { price: 320, type: 'main', veg: false, spicy: 'medium' },
    'paneer butter masala': { price: 249, type: 'main', veg: true, spicy: 'mild' },
    'chicken biryani': { price: 299, type: 'rice', veg: false, spicy: 'medium' },
    'veg biryani': { price: 229, type: 'rice', veg: true, spicy: 'mild' },
    'masala dosa': { price: 95, type: 'south indian', veg: true, spicy: 'mild' },
    'pani puri': { price: 45, type: 'snack', veg: true, spicy: 'hot' },
    'samosa': { price: 25, type: 'snack', veg: true, spicy: 'mild' },
    'pizza': { price: 399, type: 'italian', veg: true, spicy: 'none' },
    'burger': { price: 249, type: 'american', veg: false, spicy: 'mild' },
    'naan': { price: 45, type: 'bread', veg: true, spicy: 'none' },
    'dal tadka': { price: 149, type: 'main', veg: true, spicy: 'mild' }
  };

  const generateResponse = (userMessage: string): { content: string; suggestions?: string[] } => {
    const message = userMessage.toLowerCase();
    
    // Handle specific dish searches
    const dishNames = Object.keys(foodDatabase);
    const mentionedDish = dishNames.find(dish => message.includes(dish));
    
    if (mentionedDish) {
      const dish = foodDatabase[mentionedDish];
      return {
        content: `Great choice! ${mentionedDish} is available for ₹${dish.price}. It's ${dish.veg ? 'vegetarian' : 'non-vegetarian'} and has ${dish.spicy} spice level. Would you like me to search for it or show you similar dishes?`,
        suggestions: [`Search for ${mentionedDish}`, 'Show similar dishes', 'Add to search', 'View full menu']
      };
    }

    // Handle category-based queries
    if (quickResponses.greetings.some(g => message.includes(g))) {
      return {
        content: "Hello! Welcome to Istakbal! I'm here to help you find delicious food. What are you in the mood for today?",
        suggestions: ['Show popular dishes', 'Find vegetarian food', 'Quick delivery options', 'Browse menu']
      };
    }

    if (quickResponses.menu.some(m => message.includes(m))) {
      return {
        content: "We have an amazing variety! Our menu includes Indian classics like butter chicken and biryani, Italian dishes like pizza and pasta, street food favorites like pani puri and samosa, and much more. Would you like me to show you specific categories?",
        suggestions: ['Indian dishes', 'Street food', 'Italian food', 'Vegetarian options']
      };
    }

    if (quickResponses.popular.some(p => message.includes(p))) {
      return {
        content: "Our most popular dishes are Butter Chicken (₹320), Chicken Biryani (₹299), Margherita Pizza (₹399), and Pani Puri (₹45). These are customer favorites! Which one catches your interest?",
        suggestions: ['Search butter chicken', 'Search chicken biryani', 'Search pizza', 'Search pani puri']
      };
    }

    if (quickResponses.vegetarian.some(v => message.includes(v))) {
      return {
        content: "We have excellent vegetarian options! Try our Paneer Butter Masala (₹249), Masala Dosa (₹95), Veg Biryani (₹229), or our famous Pani Puri (₹45). All are delicious and meat-free!",
        suggestions: ['Search paneer dishes', 'Search dosa', 'Search veg biryani', 'Show all veg options']
      };
    }

    if (quickResponses.budget.some(b => message.includes(b))) {
      return {
        content: "Great budget options under ₹100: Samosa (₹25), Pani Puri (₹45), Masala Dosa (₹95), French Fries (₹65), and Idli Sambhar (₹65). Tasty and affordable!",
        suggestions: ['Search budget snacks', 'Search samosa', 'Search dosa', 'Show under ₹50']
      };
    }

    if (quickResponses.spicy.some(s => message.includes(s))) {
      return {
        content: "Love spicy food? Try our spiciest options: Pani Puri with extra spicy water, Chicken 65, Spicy Biryani, or Hot Wings. These will definitely bring the heat!",
        suggestions: ['Search spicy dishes', 'Search chicken 65', 'Search hot wings', 'Show spicy options']
      };
    }

    if (quickResponses.dinner.some(d => message.includes(d))) {
      return {
        content: "Perfect dinner options: Butter Chicken with Naan (₹365 combo), Chicken Biryani (₹299), Pasta with Garlic Bread, or a hearty Dal Tadka with Rice. What sounds good?",
        suggestions: ['Search dinner combos', 'Search biryani', 'Search pasta', 'Search dal tadka']
      };
    }

    if (quickResponses.fast.some(f => message.includes(f))) {
      return {
        content: "For quick delivery (10-15 mins), try our street food: Pani Puri, Samosa, French Fries, or Chicken Popcorn. These are prepared fast and delivered even faster!",
        suggestions: ['Search quick snacks', 'Search pani puri', 'Search samosa', 'Show fast delivery']
      };
    }

    // Generic help response
    return {
      content: "I can help you find dishes, check prices, or get recommendations based on your preferences. Just ask me about specific dishes, cuisines, or what you're in the mood for!",
      suggestions: ['Show popular dishes', 'Find budget options', 'Search specific dish', 'Browse categories']
    };
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const response = generateResponse(userMessage.content);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: response.content,
        timestamp: new Date(),
        suggestions: response.suggestions
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleSuggestionClick = (suggestion: string) => {
    if (suggestion.startsWith('Search ')) {
      const query = suggestion.replace('Search ', '').replace('for ', '');
      navigate(`/search?q=${encodeURIComponent(query)}`);
      setIsOpen(false);
    } else if (suggestion.includes('menu')) {
      navigate('/menu');
      setIsOpen(false);
    } else {
      setInputValue(suggestion);
      handleSend();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="h-14 w-14 rounded-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 shadow-lg transition-all duration-300 hover:shadow-xl"
        >
          {isOpen ? (
            <X className="h-6 w-6 text-white" />
          ) : (
            <div className="relative">
              <MessageCircle className="h-6 w-6 text-white" />
              <Sparkles className="h-3 w-3 text-yellow-300 absolute -top-1 -right-1 animate-pulse" />
            </div>
          )}
        </Button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)]">
          <Card className="flex flex-col h-[500px] shadow-2xl border-0 bg-white">
            {/* Header */}
            <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-t-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="h-8 w-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    <ChefHat className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">AI Food Assistant</h3>
                    <p className="text-xs opacity-90">Powered by Istakbal</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white hover:bg-opacity-20 h-8 w-8 p-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-lg ${
                    message.type === 'user' 
                      ? 'bg-orange-500 text-white' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    <p className="text-sm">{message.content}</p>
                    {message.suggestions && (
                      <div className="mt-2 space-y-1">
                        {message.suggestions.map((suggestion, index) => (
                          <button
                            key={index}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="block w-full text-left text-xs bg-white bg-opacity-20 hover:bg-opacity-30 px-2 py-1 rounded transition-all duration-200"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 p-3 rounded-lg">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me about dishes, prices, or recommendations..."
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <Button
                  onClick={handleSend}
                  disabled={!inputValue.trim() || isTyping}
                  size="sm"
                  className="bg-orange-500 hover:bg-orange-600"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  );
};

export default AISearchAssistant;