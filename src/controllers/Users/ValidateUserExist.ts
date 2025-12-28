import { Request, Response } from 'express'
import User from '../../models/User/Professional'

export const ValidateUserExist = async (req: Request, res: Response) => {
  const {
    params: { email },
  } = req || {}

  const userExists = await User.exists({ email })

  if (!userExists) {
    return res.status(200).json({
      message: 'Usuário não existe, vamos criar-lo ?',
      email,
      exists: !!userExists,
    })
  }

  res.status(200).json({
    message: 'Usuário encontrado',
    email,
    exists: !!userExists,
  })
}
