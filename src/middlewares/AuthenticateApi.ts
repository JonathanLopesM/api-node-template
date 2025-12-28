import { Request, Response, NextFunction } from 'express'
import jwt, { JwtPayload } from 'jsonwebtoken'
import User from '../models/User/Professional'
import Tenant from '../models/Tenant'

const VALID_API_KEY = process.env.VALID_API_KEY || ''
const SECRET = process.env.SECRET || ''
const N8N_SECRET = process.env.N8N_SECRET || ''

interface CustomJwtPayload extends JwtPayload {
  id: string
}

const openPaths = [
  '/users/',
  '/appointments',
  '/get-events',
  '/userExist',
  '/appointmentsExists',
  '/auth/login',
  '/createAccount',
  '/webhook/paystatus',
  '/auth/refresh-token',
  '/webhook/evolution/status',
  '/confirm',
  '/confirmAppoint',
]

export const authenticateApiKey = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { path, headers, query } = req

    // 1. Se for rota pública, já libera
    if (path.startsWith('/webhook/paystatus')) {
      return next()
    }

    // 2. Verifica API Key
    const apiKey = headers['api-key']
    if (!apiKey) {
      return res.status(401).json({ message: 'API Key is missing' })
    }
    if (apiKey !== VALID_API_KEY) {
      return res.status(403).json({ message: 'Invalid API Key' })
    }

    const isPublic = openPaths.some((p) => path.startsWith(p))
    if (isPublic) {
      return next()
    }

    // 3. Se tiver tenantId, libera
    if (query.tenantId) {
      return next()
    }

    // 4. Verifica token JWT
    const authHeader = headers.authorization
    const token = authHeader?.split(' ')[1]

    // N8N AUTHENTICATION VALID
    const n8nSecret = headers['n8n-token']
    if (n8nSecret && n8nSecret == N8N_SECRET) {
      return next()
    }
    if (!token) {
      return res.status(401).json({ message: 'Token não fornecido' })
    }

    const decoded = jwt.verify(token, SECRET) as CustomJwtPayload

    if (!decoded?.id) {
      return res.status(401).json({ message: 'ID não encontrado no token' })
    }

    const user = await User.findById(decoded.id).lean()
    if (!user) {
      return res.status(401).json({ message: 'Usuário não encontrado' })
    }

    const { password, ...rest } = user

    const tenant = await Tenant.findOne(
      { tenantId: user.tenantId },
      { bannerImageUrl: true, timezone: true },
      { autopopulate: false, lean: true }
    )

    // 5. Seta user e tenantId no request
    req.user = { ...rest, ...tenant }
    req.tenantId = user.tenantId

    next()
  } catch (err: any) {
    if (
      err.name === 'JsonWebTokenError' ||
      err.name === 'TokenExpiredError' ||
      err.name === 'NotBeforeError'
    ) {
      return res.status(401).json({
        message: 'Token inválido ou expirado',
        error: 'TokenExpiredError',
      })
    }

    // Outros erros inesperados: 500
    return res.status(500).json({ message: 'Erro interno na autenticação' })
  }
}
