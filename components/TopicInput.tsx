'use client'

import { useState } from 'react'
import { useProjectStore } from '@/lib/store'

interface TopicInputProps {
  onSubmit: () => void
}

export default function TopicInput({ onSubmit }: TopicInputProps) {
  const [topic, setTopic] = useState('')
  const { setProject, setLoading, setError, loading } = useProjectStore()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!topic.trim()) {
      setError('请输入主题')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/script/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate script')
      }

      const data = await response.json()
      setProject({
        id: data.id,
        topic,
        script: data.script,
        imageUrl: null,
        audioUrl: null,
        srtUrl: null,
        videoUrl: null,
        audioDuration: null,
        status: 'draft',
      })

      onSubmit()
    } catch (error) {
      console.error('Error:', error)
      setError('生成脚本失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        第一步：输入主题
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="topic"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            视频主题
          </label>
          <input
            type="text"
            id="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="例如：如何在周末恢复精力"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            disabled={loading}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? '生成中...' : '生成脚本'}
        </button>
      </form>
    </div>
  )
}
