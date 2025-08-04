import { NextRequest, NextResponse } from 'next/server'
import { geminiService } from '@/lib/gemini'

export async function POST(request: NextRequest) {
  try {
    const { message, currentCode, action } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    let response: string
    let updatedCode: string | null = null

    if (action === 'refine' && currentCode) {
      // User wants to modify the code
      updatedCode = await geminiService.refineApp(currentCode, message)
      response = `I've updated your app based on your request: "${message}". The changes have been applied to your code.`
    } else {
      // General chat response
      response = await geminiService.generateChatResponse(message, currentCode || '')
    }

    return NextResponse.json({
      success: true,
      response,
      updatedCode,
      message: 'Chat response generated successfully'
    })

  } catch (error) {
    console.error('Chat error:', error)
    return NextResponse.json(
      { error: 'Failed to process chat message' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Chat API for React App Generator',
    endpoints: {
      chat: 'POST /api/chat - Send chat messages and refine code'
    }
  })
}