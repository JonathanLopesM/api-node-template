import { Agenda } from 'agenda'
import { readdirSync } from 'fs'
import { join, extname } from 'path'

export const registerAllJobs = async (agenda: Agenda) => {
  const servicesDir = join(__dirname, 'services')
  // Só arquivos .ts (já que você roda com tsx)
  const files = readdirSync(servicesDir).filter((f) =>
    ['.js', '.ts'].includes(extname(f))
  )

  for (const file of files) {
    if (file === 'index.ts' || file === 'index.js') continue
    const modulePath = `./services/${file}`
    const jobModule = await import(modulePath)

    const { jobName, handler, schedule, interval } = jobModule

    if (!jobName || typeof handler !== 'function') {
      console.warn(`⚠️ Job mal configurado em: ${file}`)
      continue
    }

    // define o job
    agenda.define(jobName, handler)
    console.info(`✅ Job registrado: ${jobName}`)

    // agenda execução
    if (schedule) {
      await agenda.schedule(schedule, jobName, handler)
      console.info(`   🕒 Agendado para: ${schedule}`)
    } else if (interval) {
      await agenda.every(interval, jobName)
      console.info(`   🔁 Rodará a cada: ${interval}`)
    }
  }
}
