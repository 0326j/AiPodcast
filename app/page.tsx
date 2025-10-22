'use client'

import { useState } from 'react'
import TopicInput from '@/components/TopicInput'
import ScriptEditor from '@/components/ScriptEditor'
import ImageUpload from '@/components/ImageUpload'
import VideoGenerator from '@/components/VideoGenerator'
import VideoPlayer from '@/components/VideoPlayer'
import { useProjectStore } from '@/lib/store'

export default function Home() {
  const { project } = useProjectStore()
  const [step, setStep] = useState<
    'topic' | 'script' | 'image' | 'generate' | 'complete'
  >('topic')

  const handleTopicSubmit = () => {
    setStep('script')
  }

  const handleScriptConfirm = () => {
    setStep('image')
  }

  const handleImageUpload = () => {
    setStep('generate')
  }

  const handleVideoComplete = () => {
    setStep('complete')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            🎬 AI 视频博客生成器
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            输入主题，AI 自动生成脚本、语音和视频
          </p>
        </header>

        <div className="max-w-4xl mx-auto">
          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex justify-between items-center">
              {['topic', 'script', 'image', 'generate', 'complete'].map(
                (s, index) => (
                  <div
                    key={s}
                    className={`flex-1 text-center ${
                      step === s
                        ? 'text-blue-600 font-semibold'
                        : 'text-gray-400'
                    }`}
                  >
                    <div
                      className={`mx-auto w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                        step === s
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-300 text-gray-600'
                      }`}
                    >
                      {index + 1}
                    </div>
                    <div className="text-sm">
                      {s === 'topic' && '输入主题'}
                      {s === 'script' && '编辑脚本'}
                      {s === 'image' && '上传图片'}
                      {s === 'generate' && '生成视频'}
                      {s === 'complete' && '完成'}
                    </div>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Step Content */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8">
            {step === 'topic' && <TopicInput onSubmit={handleTopicSubmit} />}
            {step === 'script' && (
              <ScriptEditor onConfirm={handleScriptConfirm} />
            )}
            {step === 'image' && (
              <ImageUpload onUpload={handleImageUpload} />
            )}
            {step === 'generate' && (
              <VideoGenerator onComplete={handleVideoComplete} />
            )}
            {step === 'complete' && project?.videoUrl && (
              <VideoPlayer videoUrl={project.videoUrl} />
            )}
          </div>

          {/* Project Info */}
          {project && (
            <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow p-4">
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                项目状态
              </h3>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                <p>主题: {project.topic}</p>
                <p>状态: {project.status}</p>
                {project.audioDuration && (
                  <p>音频时长: {project.audioDuration.toFixed(2)}秒</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
