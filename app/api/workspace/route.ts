import { NextRequest, NextResponse } from 'next/server'
import { daytonaService } from '@/lib/daytona'

export async function POST(request: NextRequest) {
  try {
    const { name } = await request.json()

    if (!name) {
      return NextResponse.json(
        { error: 'Workspace name is required' },
        { status: 400 }
      )
    }

    // Create workspace using Daytona service
    const workspace = await daytonaService.createWorkspace(name)

    return NextResponse.json({
      success: true,
      workspace,
      message: 'Workspace created successfully'
    })

  } catch (error) {
    console.error('Workspace creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create workspace' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const workspaceId = searchParams.get('id')

    if (!workspaceId) {
      return NextResponse.json(
        { error: 'Workspace ID is required' },
        { status: 400 }
      )
    }

    // Get workspace status
    const workspace = await daytonaService.getWorkspaceStatus(workspaceId)

    return NextResponse.json({
      success: true,
      workspace
    })

  } catch (error) {
    console.error('Workspace status error:', error)
    return NextResponse.json(
      { error: 'Failed to get workspace status' },
      { status: 500 }
    )
  }
}