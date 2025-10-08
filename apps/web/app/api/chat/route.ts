import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, session_id, context } = body;

    // Proxy request to backend API
    const backendUrl = `${process.env.NEXT_PUBLIC_API_URL}/chat/message`;
    
    const response = await fetch(backendUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': request.headers.get('Authorization') || '',
      },
      body: JSON.stringify({
        message,
        session_id,
        context,
      }),
    });

    if (!response.ok) {
      throw new Error(`Backend API error: ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: { 
          code: 'CHAT_ERROR',
          message: 'Failed to process chat message',
          trace_id: crypto.randomUUID()
        } 
      },
      { status: 500 }
    );
  }
}