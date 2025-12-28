import { MongoClient } from 'mongodb'
import { agenda } from './config/agenda'
import { registerAllJobs } from './controllers/jobs'
import mongoose from 'mongoose'
import { loadModels } from './utils/loadModels'

console.log('🔗 Mongoose conectado no Worker')

const MONGO_URL = process.env.DB_URL || ''

async function startWorker() {
  try {
    console.log('🚀 Iniciando Worker do Agenda...')

    // Conecta no Mongo
    await mongoose.connect(MONGO_URL)

    console.log('📦 Mongo conectado no Worker')

    //carrega todas as models
    loadModels()

    // Registra todos os jobs
    await registerAllJobs(agenda)

    // Inicializa o Agenda
    await agenda.start()
    console.log('⏱️ Agenda Worker rodando!')
  } catch (error) {
    console.error('❌ Erro ao iniciar Worker:', error)
    process.exit(1)
  }
}

startWorker()
