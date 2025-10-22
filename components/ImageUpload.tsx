'use client'

import { useState, useRef } from 'react'
import { useProjectStore } from '@/lib/store'
import Image from 'next/image'

interface ImageUploadProps {
  onUpload: () => void
}

export default function ImageUpload({ onUpload }: ImageUploadProps) {
  const { project, updateProject, setLoading, setError, loading } =
    useProjectStore()
  const [preview, setPreview] = useState<string | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(selectedFile)
    }
  }

  const handleUpload = async () => {
    if (!file || !project?.id) {
      setError('请选择图片')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('projectId', project.id)

      const response = await fetch('/api/upload/image', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Failed to upload image')
      }

      const data = await response.json()
      updateProject({ imageUrl: data.imageUrl })
      onUpload()
    } catch (error) {
      console.error('Error:', error)
      setError('上传图片失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        第三步：上传背景图
      </h2>
      <div className="space-y-4">
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 transition-colors dark:border-gray-600"
        >
          {preview ? (
            <div className="relative w-full h-64">
              <Image
                src={preview}
                alt="Preview"
                fill
                className="object-contain"
              />
            </div>
          ) : (
            <div className="space-y-2">
              <div className="text-6xl">📷</div>
              <p className="text-gray-600 dark:text-gray-300">
                点击上传图片或拖拽到这里
              </p>
              <p className="text-sm text-gray-500">
                支持 JPG、PNG 格式，建议尺寸 1920x1080
              </p>
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
        {preview && (
          <button
            onClick={handleUpload}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? '上传中...' : '确认并继续'}
          </button>
        )}
      </div>
    </div>
  )
}
