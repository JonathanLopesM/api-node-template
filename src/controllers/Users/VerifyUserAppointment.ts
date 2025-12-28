import { Request, Response } from 'express'
import UserClient from '../../models/User/Client'

export const VerifyUserAppointment = async (req: Request, res: Response) => {
  const {
    query: { cellphone = '' },
  } = req || {}

  if (!cellphone) {
    return res.status(200).json({
      message: 'Não foi enviado nenhum telefone',
    })
  }

  const onlyNumbers = String(cellphone).replace(/\D/g, '')

  const userExists = await UserClient.findOne(
    { cellphone: onlyNumbers, scope: 'client' },
    { email: true, cellphone: true, name: true },
    { autopopulate: false }
  )

  if (!userExists) {
    return res.status(200).json({
      message: 'Usuário não existe, vamos criar-lo ?',
      cellphone,
      exists: !!userExists,
    })
  }

  res.status(200).json({
    message: 'Usuário encontrado',
    cellphone,
    user: userExists,
  })
}
