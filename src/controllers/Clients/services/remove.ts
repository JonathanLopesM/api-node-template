import { Request, Response } from 'express'
import Client from '../../../models/Client'

/**
 * @swagger
 * /client/remove/{id}:
 *   delete:
 *     summary: Remove client
 *     description: Removes a client by ID
 *     tags: [Clients]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Client ID
 *     responses:
 *       200:
 *         description: Client removed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Usuário removido com sucesso
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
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
