import Agendash from 'agendash'
import cors from 'cors'
import express from 'express'
import rateLimit from 'express-rate-limit'
import helmet from 'helmet'
import http from 'http'
import mongoose from 'mongoose'
import swaggerUi from 'swagger-ui-express'
import { agenda } from './config/agenda'
import { swaggerSpec } from './config/swagger'

import { Server } from 'socket.io'
import { authenticateApiKey } from './middlewares/AuthenticateApi'
import router from './routes'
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

// Swagger UI Documentation
app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'Template API - Documentation',
  }),
)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Middleware para compartilhar o io via req.app
app.use((req, res, next) => {
  req.app.set('io', io)
  next()
})

app.use(helmet())
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }))

// Conectar ao MongoDB
mongoose
  .connect(MONGO_URL)
  .then(async () => {
    server.listen(PORT, () =>
      console.info(`Server is running! On port: ${PORT}`),
    )
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error)
  })

// Utilize as rotas da API
app.use('/api', authenticateApiKey, router)

// Configuração dos sockets
setupSocket(io)
