import { Request, Response } from 'express'

import { formatForDisplay } from '../../../lib/formatters'
import { RegisterClient } from './modules/RegisterClient'
import UserClient from '../../../models/User/Client'
import Client from '../../../models/Client'

export const CreateClient = async (req: Request, res: Response) => {
  const { body, tenantId } = req
  try {
    if (!body?.name) {
      return res.status(400).json({
        message: 'O nome do usuário é obrigatório',
      })
    }
    if (!body?.cellphone) {
      return res.status(400).json({
        message: 'O cellphone do usuário é obrigatório',
      })
    }

    const cellphoneFormated = formatForDisplay(body.cellphone)

    const userExists = await UserClient.findOne({
      cellphone: cellphoneFormated,
    })
    let clientUserData
    if (!userExists) {
      clientUserData = await RegisterClient(body, tenantId)
      // return res.status(400).json({
      //   message: 'Usuário já cadastrado',
      // })
    }
    const client = await new Client({
      ...clientUserData,
      ...body,
      cellphone: cellphoneFormated,
      scope: 'client',
      tenantId: req.tenantId,
    }).save()
    return res.status(200).json({
      message: 'Cliente criado com sucesso',
      data: { client },
    })
  } catch (error) {
    return res.status(400).json({
      message: 'Ocorreu um erro ao tentar criar um usuário',
      error,
    })
  }
}
