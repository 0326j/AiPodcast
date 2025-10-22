import { NextRequest, NextResponse } from 'next/server'
import { VideoService } from '@/lib/services/video.service'
import { prisma } from '@/lib/prisma'
import { v4 as uuidv4 } from 'uuid'
import path from 'path'

export async function POST(request: NextRequest) {
  try {
    const { projectId } = await request.json()

    if (!projectId) {
      return NextResponse.json(
        { error: 'Project ID is required' },
        { status: 400 }
      )
    }

    const project = await prisma.project.findUnique({
      where: { id: projectId },
    })

    if (!project) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }

    if (!project.imageUrl || !project.audioUrl || !project.srtUrl) {
      return NextResponse.json(
        { error: 'Image, audio, and subtitle are required' },
        { status: 400 }
      )
    }

    const filename = `${uuidv4()}.mp4`
    const outputPath = path.join(
      process.cwd(),
      'public',
      'uploads',
      'videos',
      filename
    )

    await prisma.project.update({
      where: { id: projectId },
      data: { status: 'processing' },
    })

    await VideoService.generateVideo(
      project.imageUrl,
      project.audioUrl,
      project.srtUrl,
      outputPath
    )

    const videoUrl = `/uploads/videos/${filename}`

    await prisma.project.update({
      where: { id: projectId },
      data: {
        videoUrl,
        status: 'completed',
      },
    })

    return NextResponse.json({
      videoUrl,
    })
  } catch (error) {
    console.error('Error generating video:', error)

    const { projectId } = await request.json()
    if (projectId) {
      await prisma.project.update({
        where: { id: projectId },
        data: { status: 'failed' },
      })
    }

    return NextResponse.json(
      { error: 'Failed to generate video' },
      { status: 500 }
    )
  }
}
