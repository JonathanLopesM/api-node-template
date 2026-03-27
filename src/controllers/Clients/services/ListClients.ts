import { Request, Response } from 'express'
import Client from '../../../models/Client'

/**
 * @swagger
 * /client/pagelist:
 *   get:
 *     summary: List all clients
 *     description: Returns a list of all clients for the authenticated tenant
 *     tags: [Clients]
 *     security:
 *       - ApiKeyAuth: []
 *     responses:
 *       200:
 *         description: List of clients
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Usuários encontrados
 *                 clients:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Client'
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
      },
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
