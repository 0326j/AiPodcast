import ffmpeg from 'fluent-ffmpeg'
import ffmpegPath from 'ffmpeg-static'
import path from 'path'
import fs from 'fs'

ffmpeg.setFfmpegPath(ffmpegPath!)

export class VideoService {
  static async generateVideo(
    imageUrl: string,
    audioUrl: string,
    srtUrl: string,
    outputPath: string
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      try {
        const imagePath = path.join(process.cwd(), 'public', imageUrl)
        const audioPath = path.join(process.cwd(), 'public', audioUrl)
        const srtPath = path.join(process.cwd(), 'public', srtUrl)

        if (!fs.existsSync(imagePath)) {
          throw new Error(`Image not found: ${imagePath}`)
        }
        if (!fs.existsSync(audioPath)) {
          throw new Error(`Audio not found: ${audioPath}`)
        }
        if (!fs.existsSync(srtPath)) {
          throw new Error(`Subtitle not found: ${srtPath}`)
        }

        ffmpeg()
          .input(imagePath)
          .loop(1)
          .input(audioPath)
          .outputOptions([
            '-c:v libx264',
            '-tune stillimage',
            '-c:a aac',
            '-b:a 192k',
            '-pix_fmt yuv420p',
            '-shortest',
            `-vf subtitles=${srtPath}:force_style='FontName=Arial,FontSize=24,PrimaryColour=&HFFFFFF&,OutlineColour=&H000000&,BorderStyle=3,Outline=2,Shadow=0,MarginV=30,Alignment=2'`,
          ])
          .output(outputPath)
          .on('start', (commandLine) => {
            console.log('FFmpeg process started:', commandLine)
          })
          .on('progress', (progress) => {
            console.log(`Processing: ${progress.percent}% done`)
          })
          .on('end', () => {
            console.log('Video generation completed')
            resolve(outputPath)
          })
          .on('error', (err) => {
            console.error('Error generating video:', err)
            reject(new Error(`Failed to generate video: ${err.message}`))
          })
          .run()
      } catch (error) {
        console.error('Error setting up video generation:', error)
        reject(error)
      }
    })
  }
}
