import { NextResponse } from 'next/server';
import { processMessage } from '@/lib/phi-engine';

/**
 * 100% PROPRIETARY φ-AI API
 * NO external dependencies (no Anthropic, no OpenAI, no APIs)
 * Pure φ-based mathematical reasoning
 */

export async function POST(request: Request) {
  const startTime = Date.now();

  try {
    const { message, history, sessionId } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Generate response using 100% PROPRIETARY φ-reasoning engine
    const response = processMessage(message, history || []);

    // Calculate response time
    const responseTime = Date.now() - startTime;

    return NextResponse.json({
      response,
      sessionId,
      responseTime,
      engine: '100% Proprietary φ-AI',
      phi: 1.618033988749895
    });

  } catch (error: any) {
    console.error('φ-AI Error:', error);

    return NextResponse.json(
      {
        error: 'Failed to process message',
        message: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
      },
      { status: 500 }
    );
  }
}
