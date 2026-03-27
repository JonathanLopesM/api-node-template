import { Request, Response } from 'express'
import Client from '../../../models/Client'

/**
 * @swagger
 * /client/list:
 *   get:
 *     summary: Search clients
 *     description: Search clients by name or cellphone
 *     tags: [Clients]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search term for client name
 *       - in: query
 *         name: cellphone
 *         schema:
 *           type: string
 *         description: Client cellphone number
 *       - in: query
 *         name: tenantId
 *         schema:
 *           type: string
 *         description: Tenant ID (optional, uses authenticated tenant if not provided)
 *     responses:
 *       200:
 *         description: Clients found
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
