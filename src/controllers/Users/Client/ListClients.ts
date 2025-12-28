import { Request, Response } from 'express'
import Client from '../../../models/Client'

export const ListClients = async (req: Request, res: Response) => {
  try {
    const tenantId = req.tenantId || undefined

    const clients = await Client.find(
      {
        tenantId,
        scope: 'client',
      },
      {
        name: true,
        cellphone: true,
        email: true,
        active: true,
      }
    )

    if (!clients.length) {
      return res.status(200).json({
        message: 'Nenhum usuário encontrado',
        clients: [],
      })
    }

    return res.status(200).json({
      message: 'Usuários encontrados',
      clients,
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ error: 'Erro interno do servidor' })
  }
}
