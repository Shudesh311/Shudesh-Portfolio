import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();
  const question = body?.question ?? '';

  // If you set CHAT_API_KEY and CHAT_API_URL in .env, this route will proxy to your external API.
  // Otherwise it falls back to a small in-memory Q&A map for prototyping.

  const CHAT_API_KEY = process.env.CHAT_API_KEY;
  const CHAT_API_URL = process.env.CHAT_API_URL;

  if (CHAT_API_KEY && CHAT_API_URL) {
    try {
      const forward = await fetch(CHAT_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${CHAT_API_KEY}`
        },
        body: JSON.stringify({ question })
      });
      const json = await forward.json();
      // assume remote returns { answer: '...' }
      return NextResponse.json(json);
    } catch (e) {
      console.error('Proxy error', e);
      return NextResponse.json({ answer: "Sorry — proxy to external API failed." }, { status: 502 });
    }
  }

  // ===== temporary in-memory Q&A fallback =====
  const fallback: Record<string, string> = {
    'hello': 'Hi there! I am a prototype avatar. I can speak using your browser.',
    'who are you': 'I am a 3D avatar for your Next.js site. Connect a real chat API when ready!',
    'what can you do': 'I can answer simple pre-programmed questions, speak, and show basic lip-sync.'
  };

  const key = question.toLowerCase().trim();
  let answer = 'Sorry, I do not understand that yet. This is a temporary demo.';
  for (const k of Object.keys(fallback)) {
    if (key.includes(k)) {
      answer = fallback[k];
      break;
    }
  }

  return NextResponse.json({ answer });
}
