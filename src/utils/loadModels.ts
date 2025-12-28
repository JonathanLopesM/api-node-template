import fs from 'fs'
import path from 'path'

export function loadModels() {
  const modelsPath = path.join(__dirname, '../models')

  function loadDirectory(dir: string) {
    const files = fs.readdirSync(dir)

    for (const file of files) {
      const fullPath = path.join(dir, file)

      // Se for pasta → entra recursivamente
      if (fs.statSync(fullPath).isDirectory()) {
        loadDirectory(fullPath)
        continue
      }

      // Ignorar arquivos que não são model
      if (!file.match(/\.(ts|js)$/)) continue

      // Ignorar arquivos de declaração
      if (file.endsWith('.d.ts')) continue

      // Importar a model
      require(fullPath)
    }
  }

  loadDirectory(modelsPath)
}
