import type { NextRequest } from 'next/server';

import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { generateText } from 'ai';
import { NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  console.log('[copilot/route.ts] POST request received');
  
  const {
    apiKey: key,
    model = 'gemini-2.5-flash-lite',
    prompt,
    system,
  } = await req.json();

  console.log('[copilot/route.ts] Input parameters:', {
    hasApiKey: !!key,
    model,
    promptLength: prompt?.length || 0,
    promptPreview: prompt?.substring(0, 100),
    systemLength: system?.length || 0,
    systemPreview: system?.substring(0, 100),
  });

  const apiKey = key || process.env.GOOGLE_GENERATIVE_AI_API_KEY;

  if (!apiKey) {
    console.log('[copilot/route.ts] ERROR: Missing API key');
    return NextResponse.json(
      { error: 'Missing Google API key.' },
      { status: 401 }
    );
  }

  console.log('[copilot/route.ts] Creating Google AI provider with model:', model);
  const google = createGoogleGenerativeAI({
    apiKey,
  });

  try {
    console.log('[copilot/route.ts] Calling generateText...');
    const result = await generateText({
      abortSignal: req.signal,
      maxOutputTokens: 200,
      model: google(model),
      prompt: prompt,
      system,
      temperature: 0.7,
    });

    console.log('[copilot/route.ts] Generate text result:', {
      text: result.text,
      finishReason: result.finishReason,
      usage: result.usage,
    });

    console.log('[copilot/route.ts] Returning response with text field:', result.text);
    return NextResponse.json({ text: result.text });
  } catch (error) {
    console.error('[copilot/route.ts] Error occurred:', {
      error,
      errorName: error instanceof Error ? error.name : 'Unknown',
      errorMessage: error instanceof Error ? error.message : String(error),
    });

    if (error instanceof Error && error.name === 'AbortError') {
      console.log('[copilot/route.ts] Request aborted by client');
      return NextResponse.json(null, { status: 408 });
    }

    console.error('[copilot/route.ts] Failed to process AI request');
    return NextResponse.json(
      { error: 'Failed to process AI request' },
      { status: 500 }
    );
  }
}
