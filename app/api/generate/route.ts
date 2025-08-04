import { NextRequest, NextResponse } from 'next/server'
import { geminiService } from '@/lib/gemini'
import { daytonaService } from '@/lib/daytona'

export async function POST(request: NextRequest) {
  try {
    const { prompt, framework = 'react', styling = 'tailwind' } = await request.json()

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }

    // Generate React app using Gemini AI
    const generatedCode = await geminiService.generateReactApp({
      prompt,
      framework,
      styling
    })

    return NextResponse.json({
      success: true,
      code: generatedCode,
      message: 'App generated successfully with Gemini 2.0 Flash'
    })

  } catch (error) {
    console.error('Generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate app with Gemini AI' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'React App Generator API',
    endpoints: {
      generate: 'POST /api/generate',
      workspace: 'POST /api/workspace',
      deploy: 'POST /api/deploy'
    }
  })
}