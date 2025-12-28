import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import http from 'http'
import Agendash from 'agendash'
import { agenda } from './config/agenda'

import router from './routes'
import { authenticateApiKey } from './middlewares/AuthenticateApi'
import { Server } from 'socket.io'
import { setupSocket } from './websocket'

const PORT = process.env.PORT || 3333
const MONGO_URL = process.env.DB_URL || ''
const app = express()

const server = http.createServer(app)
const io = new Server(server, {
  cors: {
    origin: '*', // ajuste conforme necessário
  },
})

app.use(cors())
// Painel web do Agenda
app.use('/dash', Agendash(agenda))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Middleware para compartilhar o io via req.app
app.use((req, res, next) => {
  req.app.set('io', io)
  next()
})

// Conectar ao MongoDB
mongoose
  .connect(MONGO_URL)
  .then(async () => {
    server.listen(PORT, () =>
      console.info(`Server is running! On port: ${PORT}`)
    )
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error)
  })

// Utilize as rotas da API
app.use('/api', authenticateApiKey, router)

// Configuração dos sockets
setupSocket(io)
