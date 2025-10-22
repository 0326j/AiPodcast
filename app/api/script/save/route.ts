import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const { id, script } = await request.json()

    if (!id || !script) {
      return NextResponse.json(
        { error: 'ID and script are required' },
        { status: 400 }
      )
    }

    const project = await prisma.project.update({
      where: { id },
      data: { script },
    })

    return NextResponse.json({
      success: true,
      project,
    })
  } catch (error) {
    console.error('Error saving script:', error)
    return NextResponse.json(
      { error: 'Failed to save script' },
      { status: 500 }
    )
  }
}
