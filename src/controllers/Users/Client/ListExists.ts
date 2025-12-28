import { Request, Response } from 'express'
import Client from '../../../models/Client'

export const ListExists = async (req: Request, res: Response) => {
  try {
    const { search = '', cellphone = '' } = req.query as unknown as {
      search: string
      cellphone: string
    }

    const { tenantId } = req.query
    const term = search.replace(/"/g, '').trim()

    const filter: any = {
      tenantId: tenantId || req.tenantId,
      scope: 'client',
    }

    if (cellphone) {
      filter.cellphone = cellphone
    }
    if (term) {
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      filter.name = { $regex: new RegExp(escaped, 'i') }
    }
    const clients = await Client.find(filter, {
      name: true,
      cellphone: true,
      email: true,
    })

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
