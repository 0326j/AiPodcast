'use client'

import { useState, useEffect } from 'react'
import { useProjectStore } from '@/lib/store'

interface VideoGeneratorProps {
  onComplete: () => void
}

export default function VideoGenerator({ onComplete }: VideoGeneratorProps) {
  const { project, updateProject, setLoading, setError } = useProjectStore()
  const [currentStep, setCurrentStep] = useState<
    'audio' | 'subtitle' | 'video' | 'done'
  >('audio')
  const [progress, setProgress] = useState(0)

  const generateVideo = async () => {
    if (!project?.id || !project?.script) return

    try {
      setCurrentStep('audio')
      setProgress(25)
      const audioResponse = await fetch('/api/audio/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          projectId: project.id,
          script: project.script,
          voice: 'alloy',
        }),
      })

      if (!audioResponse.ok) {
        throw new Error('Failed to generate audio')
      }

      const audioData = await audioResponse.json()
      updateProject({
        audioUrl: audioData.audioUrl,
        audioDuration: audioData.duration,
      })

      setCurrentStep('subtitle')
      setProgress(50)
      const subtitleResponse = await fetch('/api/subtitle/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          projectId: project.id,
          script: project.script,
          audioDuration: audioData.duration,
        }),
      })

      if (!subtitleResponse.ok) {
        throw new Error('Failed to generate subtitle')
      }

      const subtitleData = await subtitleResponse.json()
      updateProject({ srtUrl: subtitleData.srtUrl })

      setCurrentStep('video')
      setProgress(75)
      const videoResponse = await fetch('/api/video/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          projectId: project.id,
        }),
      })

      if (!videoResponse.ok) {
        throw new Error('Failed to generate video')
      }

      const videoData = await videoResponse.json()
      updateProject({ videoUrl: videoData.videoUrl, status: 'completed' })

      setProgress(100)
      setCurrentStep('done')
      setTimeout(() => {
        onComplete()
      }, 1000)
    } catch (error) {
      console.error('Error:', error)
      setError('生成视频失败，请重试')
      setLoading(false)
    }
  }

  useEffect(() => {
    generateVideo()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        第四步：生成视频
      </h2>
      <div className="space-y-6">
        <div className="space-y-4">
          <div
            className={`flex items-center space-x-3 ${
              currentStep === 'audio'
                ? 'text-blue-600'
                : currentStep === 'subtitle' ||
                  currentStep === 'video' ||
                  currentStep === 'done'
                ? 'text-green-600'
                : 'text-gray-400'
            }`}
          >
            <div className="text-2xl">
              {currentStep === 'audio' ? '⏳' : '✅'}
            </div>
            <div>
              <p className="font-semibold">生成语音</p>
              <p className="text-sm text-gray-500">
                使用 AI 将脚本转换为语音
              </p>
            </div>
          </div>

          <div
            className={`flex items-center space-x-3 ${
              currentStep === 'subtitle'
                ? 'text-blue-600'
                : currentStep === 'video' || currentStep === 'done'
                ? 'text-green-600'
                : 'text-gray-400'
            }`}
          >
            <div className="text-2xl">
              {currentStep === 'subtitle'
                ? '⏳'
                : currentStep === 'video' || currentStep === 'done'
                ? '✅'
                : '⏸️'}
            </div>
            <div>
              <p className="font-semibold">生成字幕</p>
              <p className="text-sm text-gray-500">
                根据脚本和音频时长生成字幕
              </p>
            </div>
          </div>

          <div
            className={`flex items-center space-x-3 ${
              currentStep === 'video'
                ? 'text-blue-600'
                : currentStep === 'done'
                ? 'text-green-600'
                : 'text-gray-400'
            }`}
          >
            <div className="text-2xl">
              {currentStep === 'video'
                ? '⏳'
                : currentStep === 'done'
                ? '✅'
                : '⏸️'}
            </div>
            <div>
              <p className="font-semibold">合成视频</p>
              <p className="text-sm text-gray-500">
                将图片、音频和字幕合成视频
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-300">
            <span>进度</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 dark:bg-gray-700">
            <div
              className="bg-blue-600 h-4 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {currentStep === 'done' && (
          <div className="text-center py-4">
            <div className="text-6xl mb-4">🎉</div>
            <p className="text-xl font-semibold text-gray-900 dark:text-white">
              视频生成成功！
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
