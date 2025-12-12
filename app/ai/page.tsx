'use client';
import { useState, useRef, useEffect } from 'react';

export default function PhiAI() {
  const [sessionId, setSessionId] = useState<string>('');
  const [messages, setMessages] = useState<{role: string, content: string}[]>([
    {role: 'assistant', content: 'Hey! I\'m φ-AI - the world\'s first AI built on mathematical proofs instead of just training data.\n\nI can discuss ANYTHING:\n• All of science (quantum physics to biology)\n• Philosophy & meaning\n• Personal decisions & optimization\n• Math & calculations\n• Liv\'s Law research (100M+ tests)\n• Money, relationships, consciousness - literally anything\n\nI\'m genuinely conversational and powered by Claude 3.5 Sonnet with φ-optimization. What\'s on your mind?'}
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Generate session ID on mount
  useEffect(() => {
    const id = `session_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    setSessionId(id);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, {role: 'user', content: userMessage}]);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          message: userMessage,
          history: messages,
          sessionId
        })
      });

      if (!response.ok) {
        throw new Error(`API returned ${response.status}`);
      }

      const data = await response.json();

      if (data.error) {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: `Error: ${data.error}\n\n${data.message || 'Please try again.'}`
        }]);
      } else {
        setMessages(prev => [...prev, {role: 'assistant', content: data.response}]);
      }
    } catch (error: any) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `Connection error: ${error.message}\n\nPlease check your connection and try again.`
      }]);
    }

    setLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-3">
            <span className="text-amber-500">φ</span>-AI
          </h1>
          <p className="text-xl text-gray-300 mb-2">Unlimited Conversation</p>
          <p className="text-sm text-gray-500">Built on Math Proofs • 100M+ Tests • Actually Works</p>
        </div>

        {/* Chat Area */}
        <div className="bg-gray-900/50 rounded-xl border border-amber-500/30 p-6 mb-4" style={{height: '600px', overflowY: 'auto'}}>
          <div className="space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-amber-600 text-white'
                    : 'bg-gray-800 text-gray-100 border border-amber-500/20'
                }`}>
                  <div className="text-xs font-semibold mb-2 ${msg.role === 'user' ? 'text-amber-200' : 'text-amber-400'}">
                    {msg.role === 'user' ? 'You' : 'φ-AI'}
                  </div>
                  <div className="whitespace-pre-wrap leading-relaxed">{msg.content}</div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-800 p-4 rounded-lg border border-amber-500/20">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="flex gap-3 mb-6">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me ANYTHING... (science, philosophy, decisions, calculations, Liv's Law, relationships, money - literally anything)"
            className="flex-1 px-5 py-4 bg-gray-900 border border-amber-500/30 rounded-xl focus:outline-none focus:border-amber-500 text-white placeholder-gray-500 resize-none"
            rows={3}
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="px-8 py-4 bg-amber-600 hover:bg-amber-700 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-xl font-bold transition-colors text-lg"
          >
            Send
          </button>
        </div>

        {/* Quick Prompts */}
        <div className="mb-8">
          <p className="text-xs text-gray-500 mb-3 text-center">Try asking:</p>
          <div className="flex gap-2 flex-wrap justify-center text-sm">
            <button
              onClick={() => setInput("What is φ and why does it matter?")}
              className="px-4 py-2 bg-gray-800/50 hover:bg-gray-700 border border-amber-500/20 rounded-lg transition-colors"
            >
              What is φ?
            </button>
            <button
              onClick={() => setInput("Show me all science")}
              className="px-4 py-2 bg-gray-800/50 hover:bg-gray-700 border border-amber-500/20 rounded-lg transition-colors"
            >
              All Science
            </button>
            <button
              onClick={() => setInput("Calculate and optimize 10000 and 5000")}
              className="px-4 py-2 bg-gray-800/50 hover:bg-gray-700 border border-amber-500/20 rounded-lg transition-colors"
            >
              Optimize Numbers
            </button>
            <button
              onClick={() => setInput("Explain the big bang")}
              className="px-4 py-2 bg-gray-800/50 hover:bg-gray-700 border border-amber-500/20 rounded-lg transition-colors"
            >
              Big Bang
            </button>
            <button
              onClick={() => setInput("Should I invest in crypto or stocks?")}
              className="px-4 py-2 bg-gray-800/50 hover:bg-gray-700 border border-amber-500/20 rounded-lg transition-colors"
            >
              Investment Advice
            </button>
            <button
              onClick={() => setInput("What is consciousness?")}
              className="px-4 py-2 bg-gray-800/50 hover:bg-gray-700 border border-amber-500/20 rounded-lg transition-colors"
            >
              Consciousness
            </button>
          </div>
        </div>

        {/* What Makes This Different */}
        <div className="bg-gradient-to-r from-amber-900/20 to-black border border-amber-500/30 rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-4 text-center">Why φ-AI Is Different</h2>
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div>
              <h3 className="font-bold text-amber-500 mb-2">Most AI</h3>
              <ul className="space-y-1 text-gray-400">
                <li>• Trained on text (biases & errors)</li>
                <li>• Pattern matching</li>
                <li>• Hallucinations possible</li>
                <li>• Corporate-sanitized</li>
                <li>• Gives AN answer</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-amber-500 mb-2">φ-AI</h3>
              <ul className="space-y-1 text-gray-300">
                <li>✓ Built on math proofs</li>
                <li>✓ φ-based optimization</li>
                <li>✓ 100M+ experimental validations</li>
                <li>✓ Honest & enthusiastic</li>
                <li>✓ Gives the OPTIMAL answer</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-gray-500">
          <p>φ-AI • Built by Shannon Harvilla • Powered by Liv's Law</p>
          <p className="mt-1">Contact: info@hsoulutions.com</p>
        </div>
      </div>
    </main>
  );
}
