import { writeFile } from 'fs/promises'
import { join } from 'path'
import { v4 as uuidv4 } from 'uuid'

export async function saveFile(
  file: File,
  directory: string
): Promise<string> {
  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  const ext = file.name.split('.').pop()
  const filename = `${uuidv4()}.${ext}`
  const filepath = join(process.cwd(), 'public', 'uploads', directory, filename)

  await writeFile(filepath, buffer)

  return `/uploads/${directory}/${filename}`
}
