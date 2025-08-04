import { NextRequest, NextResponse } from 'next/server'
import { daytonaService } from '@/lib/daytona'

export async function POST(request: NextRequest) {
  try {
    const { workspaceId, code } = await request.json()

    if (!workspaceId || !code) {
      return NextResponse.json(
        { error: 'Workspace ID and code are required' },
        { status: 400 }
      )
    }

    // Deploy app using Daytona service
    const deployUrl = await daytonaService.deployApp(workspaceId, code)

    return NextResponse.json({
      success: true,
      deployUrl,
      message: 'App deployed successfully'
    })

  } catch (error) {
    console.error('Deployment error:', error)
    return NextResponse.json(
      { error: 'Failed to deploy app' },
      { status: 500 }
    )
  }
}