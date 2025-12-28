import { Request, Response } from 'express'
import Client from '../../../models/Client'

export const RemoveClient = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const clientsExist = await Client.exists({ _id: id })

    if (!clientsExist) {
      return res.status(200).json({
        message: 'Usuário não encontrado',
        clients: [],
      })
    }

    const respo = await Client.deleteOne({ _id: id })

    return res.status(200).json({
      message: 'Usuário removido com sucesso',
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ error: 'Erro interno do servidor' })
  }
}
