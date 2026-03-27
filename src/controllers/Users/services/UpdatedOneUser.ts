import { Request, Response } from 'express'
import User from '../../../models/User/Professional'

/**
 * @swagger
 * /users/{id}:
 *   patch:
 *     summary: Update user
 *     description: Updates an existing user
 *     tags: [Users]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateUserRequest'
 *     responses:
 *       200:
 *         description: User updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Updated data One user 123
 *                 response:
 *                   $ref: '#/components/schemas/User'
 *       400:
 *         description: Update error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: User not found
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
export const UpdatedOneUser = async (req: Request, res: Response) => {
  const { id } = req.params
  const { body } = req || {}
  let response
  try {
    const user = await User.findOne({ _id: id })

    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado' })
    }

    if (body?.password && !body?.password.length) {
      delete body?.password
    }
    const data = {
      ...user.toObject(),
      ...body,
    }

    if (user) {
      response = await User.findByIdAndUpdate({ _id: id }, data, {
        new: true,
        runValidators: true,
      })
    }

    return res.status(200).json({
      message: `Updated data One user ${id}`,
      response,
    })
  } catch (error) {
    res.status(400).json({
      message: 'Ocorreu um erro ao atualizar o usuário',
    })
  }
}
