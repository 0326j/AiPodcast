import OpenAI from 'openai'
import fs from 'fs'
import ffmpeg from 'fluent-ffmpeg'
import ffmpegPath from 'ffmpeg-static'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

if (ffmpegPath) {
  ffmpeg.setFfmpegPath(ffmpegPath)
}

export class OpenAIService {
  static async generateScript(topic: string): Promise<string> {
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: '你是一个专业的博客脚本撰写助手。请根据用户提供的主题，生成一篇300-600字的博客脚本。脚本要有吸引力，语言流畅，适合作为视频旁白。',
          },
          {
            role: 'user',
            content: `请为以下主题生成一篇博客脚本：${topic}`,
          },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      })

      return response.choices[0].message.content || ''
    } catch (error) {
      console.error('Error generating script:', error)
      throw new Error('Failed to generate script')
    }
  }

  static async generateAudio(
    script: string,
    outputPath: string,
    voice: 'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer' = 'alloy'
  ): Promise<{ audioPath: string; duration: number }> {
    try {
      const mp3 = await openai.audio.speech.create({
        model: 'tts-1',
        voice: voice,
        input: script,
        speed: 1.0,
      })

      const buffer = Buffer.from(await mp3.arrayBuffer())
      fs.writeFileSync(outputPath, buffer)

      const duration = await this.getAudioDuration(outputPath)

      return {
        audioPath: outputPath,
        duration,
      }
    } catch (error) {
      console.error('Error generating audio:', error)
      throw new Error('Failed to generate audio')
    }
  }

  private static async getAudioDuration(audioPath: string): Promise<number> {
    return new Promise((resolve, reject) => {
      ffmpeg.ffprobe(audioPath, (err, metadata) => {
        if (err) {
          reject(err)
        } else {
          resolve(metadata?.format?.duration || 0)
        }
      })
    })
  }
}
