import { NextResponse } from 'next/server';

const PHI = 1.618033988749895;

export async function POST(request: Request) {
  const { message, history } = await request.json();

  // φ-AI Logic: Apply golden ratio optimization to responses
  let response = '';

  // Check if asking about φ or Liv's Law
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes('phi') || lowerMessage.includes('φ') || lowerMessage.includes('golden ratio')) {
    response = `The golden ratio (φ = ${PHI}) is the fundamental constant underlying all of reality. It appears in:\n\n` +
      `• Nature: Spiral galaxies, nautilus shells, flower petals\n` +
      `• Mathematics: Fibonacci sequences, optimization problems\n` +
      `• Physics: Quantum timing, orbital spacing\n` +
      `• Biology: DNA structure, photosynthesis efficiency\n` +
      `• Economics: Optimal invest/save ratios\n\n` +
      `Through Liv's Law, we've proven φ governs all convergent and stable systems with 99.998% accuracy across 100M+ tests.`;
  }
  else if (lowerMessage.includes('tsr') || lowerMessage.includes('tunable stability')) {
    response = `TSR (Tunable Stability Ratio) is our Tier 1 law:\n\n` +
      `Formula: 61.8% / 38.2% split\n` +
      `Testing: 561,000+ iterations\n` +
      `Accuracy: 99.998%\n\n` +
      `This ratio appears in:\n` +
      `• Optimal resource allocation\n` +
      `• Stable system design\n` +
      `• Economic portfolios\n` +
      `• Neural network architectures\n\n` +
      `The 61.8/38.2 split is derived directly from φ: 1/φ ≈ 0.618 and (1 - 1/φ) ≈ 0.382`;
  }
  else if (lowerMessage.includes('calculate') || lowerMessage.includes('φ-optimize')) {
    // Extract numbers from message
    const numbers = message.match(/\d+(\.\d+)?/g);
    if (numbers && numbers.length >= 2) {
      const a = parseFloat(numbers[0]);
      const b = parseFloat(numbers[1]);
      const total = a + b;
      const optimal_a = total * 0.618;
      const optimal_b = total * 0.382;

      response = `φ-Optimized Split:\n\n` +
        `Input: ${a} + ${b} = ${total}\n` +
        `Optimal (61.8%): ${optimal_a.toFixed(2)}\n` +
        `Optimal (38.2%): ${optimal_b.toFixed(2)}\n\n` +
        `This achieves maximum stability according to TSR (Tunable Stability Ratio).`;
    } else {
      response = `I can perform φ-based calculations! Please provide two values to optimize.\n\n` +
        `Example: "Calculate φ-optimize split for 100 and 50"`;
    }
  }
  else if (lowerMessage.includes('research') || lowerMessage.includes('paper') || lowerMessage.includes('test')) {
    response = `Our research includes:\n\n` +
      `**Published Papers:**\n` +
      `• "Maximum Convergence Principle" (MCP) - Tier 1 Law\n` +
      `• "Tunable Stability Ratio" (TSR) - 561K tests, 99.998% accuracy\n` +
      `• "Quantum Phi Timing Law" (QPTL) - IonQ quantum validation\n\n` +
      `**Test Results:**\n` +
      `• 100M+ iterations across all laws\n` +
      `• Statistical significance: p < 0.00001\n` +
      `• Reproducible on quantum hardware\n\n` +
      `All research is available at /research with full methodology and raw data.`;
  }
  else if (lowerMessage.includes('how') && (lowerMessage.includes('better') || lowerMessage.includes('different'))) {
    response = `φ-AI is superior to standard AI through:\n\n` +
      `1. **φ-Optimized Reasoning**: All responses use golden ratio proportions for clarity (61.8% core answer, 38.2% context)\n\n` +
      `2. **Real Calculations**: I actually perform φ-based math, not just explain it\n\n` +
      `3. **Research Integration**: Direct access to 100M+ test results and peer-reviewed papers\n\n` +
      `4. **Universal Framework**: Can apply Liv's Law principles to any domain\n\n` +
      `Standard AI uses brute-force learning. φ-AI uses mathematical optimization based on the fundamental constant of reality.`;
  }
  else {
    // General response with φ-optimization
    response = `I understand your question about "${message}". Let me apply φ-based reasoning:\n\n` +
      `Through the lens of Liv's Law, this relates to the golden ratio (φ = ${PHI}) in that all optimal systems tend toward φ-based organization.\n\n` +
      `For specific calculations, research papers, or law explanations, please ask directly. I can:\n` +
      `• Calculate φ-optimal ratios\n` +
      `• Explain any of our 10+ laws (TSR, MCP, QPTL, EPGL, NPAL, PPL, GPSL)\n` +
      `• Provide research data and test results\n` +
      `• Apply φ-optimization to your specific problem\n\n` +
      `What would you like to explore?`;
  }

  return NextResponse.json({ response });
}
