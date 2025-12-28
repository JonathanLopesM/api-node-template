// utils/dirname.ts
import { fileURLToPath } from 'url'
import path from 'path'

export const getDirname = (metaUrl: string) => {
  const __filename = fileURLToPath(metaUrl)
  const __dirname = path.dirname(__filename)
  return __dirname
}
