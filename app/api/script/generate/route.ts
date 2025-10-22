import { NextRequest, NextResponse } from 'next/server'
import { OpenAIService } from '@/lib/services/openai.service'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const { topic } = await request.json()

    if (!topic) {
      return NextResponse.json(
        { error: 'Topic is required' },
        { status: 400 }
      )
    }

    const script = await OpenAIService.generateScript(topic)

    const project = await prisma.project.create({
      data: {
        topic,
        script,
        status: 'draft',
      },
    })

    return NextResponse.json({
      id: project.id,
      script,
    })
  } catch (error) {
    console.error('Error in script generation:', error)
    return NextResponse.json(
      { error: 'Failed to generate script' },
      { status: 500 }
    )
  }
}
