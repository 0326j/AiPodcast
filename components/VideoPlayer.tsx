'use client'

interface VideoPlayerProps {
  videoUrl: string
}

export default function VideoPlayer({ videoUrl }: VideoPlayerProps) {
  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = videoUrl
    link.download = 'ai-video-blog.mp4'
    link.click()
  }

  const handleShare = async () => {
    const url = `${window.location.origin}${videoUrl}`
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'AI 视频博客',
          text: '查看我用 AI 生成的视频博客！',
          url: url,
        })
      } else {
        await navigator.clipboard.writeText(url)
        alert('链接已复制到剪贴板！')
      }
    } catch (error) {
      console.error('Error sharing:', error)
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        🎉 视频生成完成！
      </h2>
      <div className="space-y-6">
        <div className="bg-black rounded-lg overflow-hidden">
          <video
            controls
            className="w-full"
            src={videoUrl}
          >
            您的浏览器不支持视频播放
          </video>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleDownload}
            className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            ⬇️ 下载视频
          </button>
          <button
            onClick={handleShare}
            className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            🔗 分享
          </button>
        </div>

        <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
          <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">
            视频链接
          </h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={`${window.location.origin}${videoUrl}`}
              readOnly
              className="flex-1 px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded text-sm"
            />
            <button
              onClick={() => {
                navigator.clipboard.writeText(
                  `${window.location.origin}${videoUrl}`
                )
                alert('已复制！')
              }}
              className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
            >
              复制
            </button>
          </div>
        </div>

        <button
          onClick={() => window.location.reload()}
          className="w-full bg-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
        >
          🔄 创建新视频
        </button>
      </div>
    </div>
  )
}
