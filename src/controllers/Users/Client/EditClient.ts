import { Request, Response } from 'express'

import { formatForDisplay } from '../../../lib/formatters'
import { RegisterClient } from './modules/RegisterClient'
import UserClient from '../../../models/User/Client'
import Client from '../../../models/Client'

export const EditClient = async (req: Request, res: Response) => {
  const { id } = req.params
  const { body, tenantId } = req
  try {
    if (!body?.name) {
      return res.status(400).json({
        message: 'O nome do usuário é obrigatório',
      })
    }
    if (!body?.cellphone) {
      return res.status(400).json({
        message: 'O Celular do usuário é obrigatório',
      })
    }
    const cellphoneFormated = formatForDisplay(body.cellphone)

    const userExists = await UserClient.findOne({
      cellphone: cellphoneFormated,
    })

    if (!userExists) {
      return res.status(400).json({
        message: 'Usuário Não encontrado',
      })
    }
    const client = await Client.updateOne(
      { _id: id },
      {
        ...body,
        cellphone: cellphoneFormated,
        scope: 'client',
        tenantId,
      }
    )
    return res.status(200).json({
      message: 'Cliente Atualizado com sucesso',
      data: { client },
    })
  } catch (error) {
    return res.status(400).json({
      message: 'Ocorreu um erro ao tentar atualizar um usuário',
      error,
    })
  }
}
