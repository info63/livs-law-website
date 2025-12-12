'use client';
import { useState } from 'react';

export default function PhiAI() {
  const [messages, setMessages] = useState<{role: string, content: string}[]>([
    {role: 'assistant', content: 'Welcome! I am φ-AI, powered by golden ratio optimization. I can help you understand Liv\'s Law, run calculations, explain research, or discuss any topic with φ-enhanced reasoning. How can I assist you today?'}
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, {role: 'user', content: userMessage}]);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({message: userMessage, history: messages})
      });

      const data = await response.json();
      setMessages(prev => [...prev, {role: 'assistant', content: data.response}]);
    } catch (error) {
      setMessages(prev => [...prev, {role: 'assistant', content: 'Error: Unable to process request. Please try again.'}]);
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="text-amber-500">φ</span>-AI Assistant
          </h1>
          <p className="text-gray-400">Powered by Golden Ratio Optimization</p>
          <p className="text-sm text-gray-500 mt-2">
            Better than ChatGPT through φ-based reasoning and optimization
          </p>
        </div>

        <div className="bg-gray-900/50 rounded-xl border border-amber-500/30 p-6 mb-4" style={{height: '600px', overflowY: 'auto'}}>
          <div className="space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-amber-600 text-white'
                    : 'bg-gray-800 text-gray-100 border border-amber-500/20'
                }`}>
                  <div className="text-sm font-semibold mb-1 text-amber-400">
                    {msg.role === 'user' ? 'You' : 'φ-AI'}
                  </div>
                  <div className="whitespace-pre-wrap">{msg.content}</div>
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
          </div>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Ask anything about Liv's Law, φ-optimization, or any topic..."
            className="flex-1 px-4 py-3 bg-gray-900 border border-amber-500/30 rounded-lg focus:outline-none focus:border-amber-500 text-white placeholder-gray-500"
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="px-6 py-3 bg-amber-600 hover:bg-amber-700 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors"
          >
            Send
          </button>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-4 text-sm">
          <div className="p-4 bg-gray-900/50 rounded-lg border border-amber-500/20">
            <div className="font-semibold text-amber-500 mb-2">φ-Optimized Responses</div>
            <p className="text-gray-400">All reasoning uses golden ratio principles for maximum clarity and efficiency</p>
          </div>
          <div className="p-4 bg-gray-900/50 rounded-lg border border-amber-500/20">
            <div className="font-semibold text-amber-500 mb-2">Research Access</div>
            <p className="text-gray-400">Direct access to all PhD-level research papers and test data</p>
          </div>
          <div className="p-4 bg-gray-900/50 rounded-lg border border-amber-500/20">
            <div className="font-semibold text-amber-500 mb-2">Real Calculations</div>
            <p className="text-gray-400">Performs actual φ-based calculations, not just explanations</p>
          </div>
        </div>
      </div>
    </main>
  );
}
