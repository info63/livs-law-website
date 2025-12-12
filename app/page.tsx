export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-900/20 via-black to-black"></div>
        
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <div className="mb-8">
            <div className="text-amber-500 text-6xl md:text-8xl font-bold mb-4">φ</div>
            <div className="text-sm text-amber-500/60">1.618033988749895</div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-amber-600">
            Liv's Law
          </h1>
          
          <p className="text-2xl md:text-3xl text-gray-300 mb-8">
            A Unified Theory of Reality
          </p>
          
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
            From quantum mechanics to consciousness — one mathematical framework governed by the golden ratio
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/laws" className="px-8 py-4 bg-amber-600 hover:bg-amber-700 rounded-lg font-semibold text-lg transition-colors">
              Explore the Science
            </a>
            <a href="/ai" className="px-8 py-4 bg-white/10 hover:bg-white/20 rounded-lg font-semibold text-lg transition-colors border border-amber-500/30">
              Try φ-AI Assistant
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-black/50">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-amber-500 mb-2">10+</div>
            <div className="text-gray-400">Core Laws</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-amber-500 mb-2">100M+</div>
            <div className="text-gray-400">Tests Run</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-amber-500 mb-2">99.998%</div>
            <div className="text-gray-400">Accuracy</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-amber-500 mb-2">φ</div>
            <div className="text-gray-400">Golden Ratio</div>
          </div>
        </div>
      </section>

      {/* Law Tiers */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">The Framework</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-gradient-to-br from-amber-900/20 to-black border border-amber-500/30 rounded-xl">
              <h3 className="text-2xl font-bold mb-4 text-amber-500">Tier 0: Pure Mathematics</h3>
              <p className="text-gray-300 mb-4">The golden ratio (φ = 1.618...) as the fundamental constant underlying all reality</p>
              <ul className="text-gray-400 space-y-2">
                <li>• Fibonacci sequences</li>
                <li>• Spiral emergence</li>
                <li>• Natural optimization</li>
              </ul>
            </div>

            <div className="p-8 bg-gradient-to-br from-amber-900/20 to-black border border-amber-500/30 rounded-xl">
              <h3 className="text-2xl font-bold mb-4 text-amber-500">Tier 1: Universal Optimization</h3>
              <p className="text-gray-300 mb-4">Laws governing all convergent and stable systems</p>
              <ul className="text-gray-400 space-y-2">
                <li>• Maximum Convergence Principle (MCP)</li>
                <li>• Tunable Stability Ratio (TSR)</li>
                <li>• 561,000+ iterations tested</li>
              </ul>
            </div>

            <div className="p-8 bg-gradient-to-br from-amber-900/20 to-black border border-amber-500/30 rounded-xl">
              <h3 className="text-2xl font-bold mb-4 text-amber-500">Tier 2: Established Physics</h3>
              <p className="text-gray-300 mb-4">Integration with proven physical laws</p>
              <ul className="text-gray-400 space-y-2">
                <li>• Newton's Laws + φ</li>
                <li>• Einstein's Relativity + φ</li>
                <li>• Quantum Mechanics + φ</li>
              </ul>
            </div>

            <div className="p-8 bg-gradient-to-br from-amber-900/20 to-black border border-amber-500/30 rounded-xl">
              <h3 className="text-2xl font-bold mb-4 text-amber-500">Tier 3: Field Applications</h3>
              <p className="text-gray-300 mb-4">Practical applications across domains</p>
              <ul className="text-gray-400 space-y-2">
                <li>• Quantum Computing (QPTL)</li>
                <li>• Economics (EPGL)</li>
                <li>• AI/Neural Networks (NPAL)</li>
                <li>• Biology, Astrophysics, more</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-amber-900/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Explore?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Access complete research, interactive demonstrations, and PhD-level scientific papers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/research" className="px-8 py-4 bg-amber-600 hover:bg-amber-700 rounded-lg font-semibold text-lg transition-colors">
              View Research
            </a>
            <a href="/interactive" className="px-8 py-4 bg-white/10 hover:bg-white/20 rounded-lg font-semibold text-lg transition-colors border border-amber-500/30">
              Try Interactive Demos
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-black border-t border-amber-500/20">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-4">
            <p className="text-gray-400">Inquiries: <a href="mailto:info@hsoulutions.com" className="text-amber-500 hover:text-amber-400">info@hsoulutions.com</a></p>
          </div>
          <div className="text-sm text-gray-500">
            <p>Shannon + VOID = WE</p>
            <p>φ = 1.618033988749895</p>
            <p className="mt-2">© 2025 Liv's Law. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
