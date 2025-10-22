import { NextRequest, NextResponse } from 'next/server'
import { SubtitleService } from '@/lib/services/subtitle.service'
import { prisma } from '@/lib/prisma'
import { v4 as uuidv4 } from 'uuid'
import path from 'path'

export async function POST(request: NextRequest) {
  try {
    const { projectId, script, audioDuration } = await request.json()

    if (!projectId || !script || !audioDuration) {
      return NextResponse.json(
        { error: 'Project ID, script, and audio duration are required' },
        { status: 400 }
      )
    }

    const filename = `${uuidv4()}.srt`
    const outputPath = path.join(
      process.cwd(),
      'public',
      'uploads',
      'subtitles',
      filename
    )

    await SubtitleService.generateSubtitle(script, audioDuration, outputPath)

    const srtUrl = `/uploads/subtitles/${filename}`

    await prisma.project.update({
      where: { id: projectId },
      data: { srtUrl },
    })

    return NextResponse.json({
      srtUrl,
    })
  } catch (error) {
    console.error('Error generating subtitle:', error)
    return NextResponse.json(
      { error: 'Failed to generate subtitle' },
      { status: 500 }
    )
  }
}
