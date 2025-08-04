import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  try {
    const apiKey = process.env.DAYTONA_API_KEY
    const apiUrl = process.env.NEXT_PUBLIC_DAYTONA_API_URL

    if (!apiKey) {
      return NextResponse.json({
        success: false,
        error: 'DAYTONA_API_KEY not configured'
      })
    }

    // Test the Daytona API connection
    const response = await fetch(`${apiUrl}/workspace`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    })

    const data = await response.text()

    return NextResponse.json({
      success: true,
      status: response.status,
      statusText: response.statusText,
      apiUrl,
      hasApiKey: !!apiKey,
      response: data
    })

  } catch (error) {
    console.error('Daytona API test error:', error)
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    })
  }
}