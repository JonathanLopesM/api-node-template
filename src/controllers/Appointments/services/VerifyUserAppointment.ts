import { Request, Response } from 'express'
import UserClient from '../../../models/User/Client'

/**
 * @swagger
 * /appointments/verifyUser:
 *   get:
 *     summary: Verify user for appointments
 *     description: Verifies if a user exists by cellphone for appointments
 *     tags: [Appointments]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: query
 *         name: cellphone
 *         required: true
 *         schema:
 *           type: string
 *         description: User cellphone number
 *     responses:
 *       200:
 *         description: User verification result
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Usuário encontrado
 *                 cellphone:
 *                   type: string
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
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
    { autopopulate: false },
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
