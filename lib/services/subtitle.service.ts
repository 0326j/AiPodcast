import fs from 'fs'

export class SubtitleService {
  static async generateSubtitle(
    script: string,
    audioDuration: number,
    outputPath: string
  ): Promise<string> {
    try {
      const sentences = this.splitIntoSentences(script)
      const timePerSentence = audioDuration / sentences.length

      let srtContent = ''
      let currentTime = 0

      sentences.forEach((sentence, index) => {
        const startTime = currentTime
        const endTime = currentTime + timePerSentence

        srtContent += `${index + 1}\n`
        srtContent += `${this.formatTime(startTime)} --> ${this.formatTime(endTime)}\n`
        srtContent += `${sentence}\n\n`

        currentTime = endTime
      })

      fs.writeFileSync(outputPath, srtContent, 'utf-8')
      return outputPath
    } catch (error) {
      console.error('Error generating subtitle:', error)
      throw new Error('Failed to generate subtitle')
    }
  }

  private static splitIntoSentences(text: string): string[] {
    const sentences = text
      .replace(/([。！？.!?])\s*/g, '$1|')
      .split('|')
      .filter((s) => s.trim().length > 0)
      .map((s) => s.trim())

    return sentences
  }

  private static formatTime(seconds: number): string {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = Math.floor(seconds % 60)
    const ms = Math.floor((seconds % 1) * 1000)

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')},${String(ms).padStart(3, '0')}`
  }
}
