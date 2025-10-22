import { NextRequest, NextResponse } from 'next/server'
import { OpenAIService } from '@/lib/services/openai.service'
import { prisma } from '@/lib/prisma'
import { v4 as uuidv4 } from 'uuid'
import path from 'path'

export async function POST(request: NextRequest) {
  try {
    const { projectId, script, voice } = await request.json()

    if (!projectId || !script) {
      return NextResponse.json(
        { error: 'Project ID and script are required' },
        { status: 400 }
      )
    }

    const filename = `${uuidv4()}.mp3`
    const outputPath = path.join(
      process.cwd(),
      'public',
      'uploads',
      'audio',
      filename
    )

    const { duration } = await OpenAIService.generateAudio(
      script,
      outputPath,
      voice || 'alloy'
    )

    const audioUrl = `/uploads/audio/${filename}`

    await prisma.project.update({
      where: { id: projectId },
      data: {
        audioUrl,
        audioDuration: duration,
      },
    })

    return NextResponse.json({
      audioUrl,
      duration,
    })
  } catch (error) {
    console.error('Error generating audio:', error)
    return NextResponse.json(
      { error: 'Failed to generate audio' },
      { status: 500 }
    )
  }
}
