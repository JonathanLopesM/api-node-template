import { Request, Response } from 'express'

import { formatForDisplay } from '../../../lib/formatters'
import Client from '../../../models/Client'
import UserClient from '../../../models/User/Client'

/**
 * @swagger
 * /client/edit/{id}:
 *   patch:
 *     summary: Edit client
 *     description: Updates an existing client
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
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateClientRequest'
 *     responses:
 *       200:
 *         description: Client updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Cliente Atualizado com sucesso
 *                 data:
 *                   type: object
 *                   properties:
 *                     client:
 *                       $ref: '#/components/schemas/Client'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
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
      },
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
