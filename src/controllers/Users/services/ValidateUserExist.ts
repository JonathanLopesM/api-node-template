import { Request, Response } from 'express'
import User from '../../../models/User/Professional'

/**
 * @swagger
 * /userExist/{email}:
 *   get:
 *     summary: Check if user exists
 *     description: Checks if a user exists by email
 *     tags: [Users]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema:
 *           type: string
 *           format: email
 *         description: User email
 *     responses:
 *       200:
 *         description: User existence check result
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Usuário encontrado
 *                 email:
 *                   type: string
 *                   format: email
 *                 exists:
 *                   type: boolean
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
export const ValidateUserExist = async (req: Request, res: Response) => {
  const {
    params: { email },
  } = req || {}

  const userExists = await User.exists({ email })

  if (!userExists) {
    return res.status(200).json({
      message: 'Usuário não existe, vamos criar-lo ?',
      email,
      exists: !!userExists,
    })
  }

  res.status(200).json({
    message: 'Usuário encontrado',
    email,
    exists: !!userExists,
  })
}
