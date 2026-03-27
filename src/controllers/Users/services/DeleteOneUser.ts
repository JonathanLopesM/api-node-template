import { Request, Response } from 'express'
import User from '../../../models/User/Professional'

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Delete user
 *     description: Deletes a user by ID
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
 *     responses:
 *       200:
 *         description: User deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Delete One user 123, user: {...}"
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
export const DeleteOneUser = async (req: Request, res: Response) => {
  const { id } = req.params

  const response = await User.findOneAndDelete({ _id: id })

  res.status(200).json({ message: `Delete One user ${id}, user: ${response}` })
}
