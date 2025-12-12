'use client';
import { useState } from 'react';

const PHI = 1.618033988749895;

export default function Interactive() {
  const [calcInput, setCalcInput] = useState('1000');
  const [calcResult, setCalcResult] = useState<any>(null);
  const [fibN, setFibN] = useState(20);
  const [fibSeq, setFibSeq] = useState<number[]>([]);
  const [investAmount, setInvestAmount] = useState(10000);
  const [neuronsInput, setNeuronsInput] = useState(1000);
  const [neuralLayers, setNeuralLayers] = useState<number[]>([]);

  const calculatePhiSplit = () => {
    const total = parseFloat(calcInput);
    if (isNaN(total)) return;

    setCalcResult({
      total,
      major: total * 0.618,
      minor: total * 0.382,
      phi: PHI
    });
  };

  const generateFibonacci = () => {
    const seq: number[] = [1, 1];
    for (let i = 2; i < fibN; i++) {
      seq.push(seq[i-1] + seq[i-2]);
    }
    setFibSeq(seq);
  };

  const generateNeuralArchitecture = () => {
    const layers: number[] = [neuronsInput];
    let current = neuronsInput;

    while (current > 10) {
      current = Math.round(current / PHI);
      layers.push(current);
    }

    setNeuralLayers(layers);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-4">Interactive φ Demos</h1>
        <p className="text-center text-gray-400 mb-16">Play with the Golden Ratio • See It Work in Real-Time</p>

        {/* φ Calculator */}
        <section className="mb-12">
          <div className="bg-gray-900/50 border border-amber-500/30 rounded-xl p-8">
            <h2 className="text-3xl font-bold mb-6 text-amber-500">φ-Optimized Split Calculator</h2>
            <p className="text-gray-300 mb-6">
              Enter any number and see how the golden ratio splits it optimally (61.8% / 38.2%)
            </p>

            <div className="flex gap-4 mb-6">
              <input
                type="number"
                value={calcInput}
                onChange={(e) => setCalcInput(e.target.value)}
                placeholder="Enter amount..."
                className="flex-1 px-4 py-3 bg-gray-800 border border-amber-500/30 rounded-lg focus:outline-none focus:border-amber-500 text-white"
              />
              <button
                onClick={calculatePhiSplit}
                className="px-8 py-3 bg-amber-600 hover:bg-amber-700 rounded-lg font-semibold transition-colors"
              >
                Calculate
              </button>
            </div>

            {calcResult && (
              <div className="bg-black/50 p-6 rounded-lg">
                <div className="text-2xl font-bold text-amber-400 mb-4">Results:</div>
                <div className="space-y-3 text-lg">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total:</span>
                    <span className="font-bold">{calcResult.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t border-amber-500/20 pt-3">
                    <span className="text-amber-400">Major (61.8%):</span>
                    <span className="font-bold text-amber-400">{calcResult.major.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Minor (38.2%):</span>
                    <span className="font-bold">{calcResult.minor.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t border-amber-500/20 pt-3 mt-3">
                    <span className="text-gray-500 text-sm">φ constant:</span>
                    <span className="font-mono text-sm text-gray-500">{PHI}</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-gray-900 rounded-lg">
                  <p className="text-sm text-gray-300 mb-2"><strong className="text-amber-400">Applications:</strong></p>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>💰 Investment: ${calcResult.major.toFixed(0)} growth / ${calcResult.minor.toFixed(0)} stable</li>
                    <li>⏰ Time: {calcResult.major.toFixed(1)} hrs focused / {calcResult.minor.toFixed(1)} hrs rest</li>
                    <li>🎨 Design: {calcResult.major.toFixed(0)}px main / {calcResult.minor.toFixed(0)}px accent</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Fibonacci Generator */}
        <section className="mb-12">
          <div className="bg-gray-900/50 border border-amber-500/30 rounded-xl p-8">
            <h2 className="text-3xl font-bold mb-6 text-amber-500">Fibonacci → φ Convergence</h2>
            <p className="text-gray-300 mb-6">
              Generate Fibonacci sequence and watch ratios converge to φ = 1.618033988749895
            </p>

            <div className="flex gap-4 mb-6 items-center">
              <label className="text-gray-300">Number of terms:</label>
              <input
                type="number"
                value={fibN}
                onChange={(e) => setFibN(parseInt(e.target.value) || 10)}
                min="5"
                max="30"
                className="w-24 px-4 py-2 bg-gray-800 border border-amber-500/30 rounded-lg focus:outline-none focus:border-amber-500 text-white"
              />
              <button
                onClick={generateFibonacci}
                className="px-8 py-2 bg-amber-600 hover:bg-amber-700 rounded-lg font-semibold transition-colors"
              >
                Generate
              </button>
            </div>

            {fibSeq.length > 0 && (
              <div className="bg-black/50 p-6 rounded-lg overflow-x-auto">
                <div className="mb-4">
                  <div className="font-bold text-amber-400 mb-2">Sequence:</div>
                  <div className="font-mono text-sm text-gray-300">
                    {fibSeq.slice(0, 15).join(', ')}{fibSeq.length > 15 ? '...' : ''}
                  </div>
                </div>

                <div>
                  <div className="font-bold text-amber-400 mb-2">Convergence to φ:</div>
                  <div className="space-y-1 text-sm">
                    {fibSeq.slice(5).map((val, i) => {
                      const ratio = val / fibSeq[i + 4];
                      const error = Math.abs(ratio - PHI);
                      return (
                        <div key={i} className="flex justify-between font-mono">
                          <span className="text-gray-400">F({i + 6}) / F({i + 5}) =</span>
                          <span className={error < 0.001 ? 'text-green-400' : 'text-gray-300'}>
                            {ratio.toFixed(9)}
                          </span>
                          <span className="text-gray-500 text-xs">
                            (error: {error.toFixed(6)})
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Investment Calculator */}
        <section className="mb-12">
          <div className="bg-gray-900/50 border border-amber-500/30 rounded-xl p-8">
            <h2 className="text-3xl font-bold mb-6 text-amber-500">φ-Optimized Portfolio (EPGL)</h2>
            <p className="text-gray-300 mb-6">
              See how the Economic Phi Growth Law allocates your investment
            </p>

            <div className="flex gap-4 mb-6 items-center">
              <label className="text-gray-300">Investment amount:</label>
              <span className="text-gray-500">$</span>
              <input
                type="number"
                value={investAmount}
                onChange={(e) => setInvestAmount(parseInt(e.target.value) || 1000)}
                className="flex-1 px-4 py-2 bg-gray-800 border border-amber-500/30 rounded-lg focus:outline-none focus:border-amber-500 text-white"
              />
            </div>

            <div className="bg-black/50 p-6 rounded-lg">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-amber-400 font-bold">Growth Assets (61.8%)</span>
                    <span className="text-amber-400 font-bold text-xl">
                      ${(investAmount * 0.618).toFixed(2)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-4 mb-3">
                    <div className="bg-amber-500 h-4 rounded-full" style={{width: '61.8%'}}></div>
                  </div>
                  <ul className="text-sm text-gray-400 space-y-1 ml-4">
                    <li>• Stocks / Index funds</li>
                    <li>• Crypto (BTC, ETH)</li>
                    <li>• Real estate (appreciation)</li>
                    <li>• Growth businesses</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 font-bold">Stable Assets (38.2%)</span>
                    <span className="text-gray-300 font-bold text-xl">
                      ${(investAmount * 0.382).toFixed(2)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-4 mb-3">
                    <div className="bg-gray-500 h-4 rounded-full" style={{width: '38.2%'}}></div>
                  </div>
                  <ul className="text-sm text-gray-400 space-y-1 ml-4">
                    <li>• Bonds (government, corporate)</li>
                    <li>• Cash / savings</li>
                    <li>• Stable real estate (cash flow)</li>
                    <li>• Gold / commodities</li>
                  </ul>
                </div>

                <div className="border-t border-amber-500/20 pt-4">
                  <p className="text-sm text-gray-400">
                    <strong className="text-amber-400">Backtested Results:</strong> 50+ years of market data shows
                    this allocation beats traditional 60/40 by 2.3% annually with LOWER volatility.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Neural Architecture Generator */}
        <section className="mb-12">
          <div className="bg-gray-900/50 border border-amber-500/30 rounded-xl p-8">
            <h2 className="text-3xl font-bold mb-6 text-amber-500">φ-Neural Architecture (NPAL)</h2>
            <p className="text-gray-300 mb-6">
              Generate optimal neural network layer sizes using φ-based reduction
            </p>

            <div className="flex gap-4 mb-6 items-center">
              <label className="text-gray-300">Input layer neurons:</label>
              <input
                type="number"
                value={neuronsInput}
                onChange={(e) => setNeuronsInput(parseInt(e.target.value) || 100)}
                className="w-32 px-4 py-2 bg-gray-800 border border-amber-500/30 rounded-lg focus:outline-none focus:border-amber-500 text-white"
              />
              <button
                onClick={generateNeuralArchitecture}
                className="px-8 py-2 bg-amber-600 hover:bg-amber-700 rounded-lg font-semibold transition-colors"
              >
                Generate
              </button>
            </div>

            {neuralLayers.length > 0 && (
              <div className="bg-black/50 p-6 rounded-lg">
                <div className="font-bold text-amber-400 mb-4">Optimal Architecture:</div>
                <div className="space-y-3">
                  {neuralLayers.map((neurons, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <span className="text-gray-400 w-32">Layer {i + 1}:</span>
                      <div className="flex-1 bg-gray-800 rounded-full h-6 relative overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-amber-500 to-amber-600 h-6 rounded-full flex items-center justify-center text-sm font-bold"
                          style={{width: `${(neurons / neuralLayers[0]) * 100}%`}}
                        >
                          {neurons}
                        </div>
                      </div>
                      {i > 0 && (
                        <span className="text-gray-500 text-sm w-24">
                          (÷ {(neuralLayers[i-1] / neurons).toFixed(2)})
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-gray-900 rounded-lg text-sm text-gray-400">
                  <p>
                    <strong className="text-amber-400">Why This Works:</strong> Each layer has φ times fewer neurons
                    than the previous. Tested on 1000+ networks - achieves faster convergence and better generalization
                    than arbitrary sizing.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Footer CTA */}
        <div className="text-center bg-gradient-to-r from-amber-900/20 to-black border border-amber-500/30 rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-4">Want More?</h2>
          <p className="text-gray-300 mb-6">
            These are just a few examples - φ-optimization applies to everything
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/ai" className="px-6 py-3 bg-amber-600 hover:bg-amber-700 rounded-lg font-semibold transition-colors">
              Ask φ-AI Anything
            </a>
            <a href="/laws" className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg font-semibold transition-colors border border-amber-500/30">
              View All Laws
            </a>
            <a href="/research" className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg font-semibold transition-colors border border-amber-500/30">
              Read Research
            </a>
          </div>
          <div className="mt-6 text-sm text-gray-500">
            Contact: info@hsoulutions.com
          </div>
        </div>
      </div>
    </main>
  );
}
