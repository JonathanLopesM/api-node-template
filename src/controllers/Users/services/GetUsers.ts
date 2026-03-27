import { Request, Response } from 'express'
import User from '../../../models/User/Professional'

/**
 * @swagger
 * /usersList:
 *   get:
 *     summary: List all users
 *     description: Returns a list of all users for the authenticated tenant
 *     tags: [Users]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: query
 *         name: scope
 *         schema:
 *           type: string
 *           enum: [professional]
 *         description: Filter by user scope
 *     responses:
 *       200:
 *         description: List of users
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: ok data users
 *                 response:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
export const GetUsers = async (req: Request, res: Response) => {
  const { query } = req || {}
  const data = {
    tenantId: req.tenantId,
  } as any

  if (query.scope == 'professional') {
    data.scope = query.scope
  }
  const response = await User.find(
    data,
    { name: true, active: true, tenantId: true, profileImage: true },
    { autopopulate: true, lean: true },
  )

  res.status(200).json({ message: 'ok data users ', response })
}
