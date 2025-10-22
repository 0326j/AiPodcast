'use client'

import { useState, useEffect } from 'react'
import { useProjectStore } from '@/lib/store'

interface ScriptEditorProps {
  onConfirm: () => void
}

export default function ScriptEditor({ onConfirm }: ScriptEditorProps) {
  const { project, updateProject, setLoading, setError, loading } =
    useProjectStore()
  const [script, setScript] = useState(project?.script || '')

  useEffect(() => {
    if (project?.script) {
      setScript(project.script)
    }
  }, [project?.script])

  const handleSave = async () => {
    if (!project?.id || !script.trim()) {
      setError('脚本不能为空')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/script/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: project.id,
          script,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to save script')
      }

      updateProject({ script })
      onConfirm()
    } catch (error) {
      console.error('Error:', error)
      setError('保存脚本失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  const handleRegenerate = async () => {
    if (!project?.topic) return

    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/script/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic: project.topic }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate script')
      }

      const data = await response.json()
      setScript(data.script)
      updateProject({ script: data.script })
    } catch (error) {
      console.error('Error:', error)
      setError('重新生成失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        第二步：编辑脚本
      </h2>
      <div className="space-y-4">
        <div>
          <label
            htmlFor="script"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            博客脚本 ({script.length} 字)
          </label>
          <textarea
            id="script"
            value={script}
            onChange={(e) => setScript(e.target.value)}
            rows={12}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            disabled={loading}
          />
        </div>
        <div className="flex gap-4">
          <button
            onClick={handleRegenerate}
            disabled={loading}
            className="flex-1 bg-gray-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? '生成中...' : '重新生成'}
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? '保存中...' : '确认脚本'}
          </button>
        </div>
      </div>
    </div>
  )
}
