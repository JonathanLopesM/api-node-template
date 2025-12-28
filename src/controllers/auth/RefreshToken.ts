import { Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import User from '../../models/User/Professional'

const SECRET = process.env.SECRET || ''
const REFRESH_SECRET = process.env.REFRESH_SECRET || ''

export const RefreshToken = async (req: Request, res: Response) => {
  const { refreshToken } = req.body

  if (!refreshToken) {
    return res.status(401).json({ message: 'Refresh token não fornecido' })
  }

  try {
    const decoded = jwt.verify(refreshToken, REFRESH_SECRET) as { id: string }
    const user = await User.findById(decoded.id)
    if (!user) {
      return res.status(401).json({ message: 'Usuário não encontrado' })
    }

    const newAccessToken = jwt.sign({ id: user._id }, SECRET, {
      expiresIn: '15m',
    })
    const newRefreshToken = jwt.sign({ id: user._id }, REFRESH_SECRET, {
      expiresIn: '7d',
    })

    return res.json({
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    })
  } catch (err) {
    return res.status(403).json({ message: 'Refresh token inválido' })
  }
}
