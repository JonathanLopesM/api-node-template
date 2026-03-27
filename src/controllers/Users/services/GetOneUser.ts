import { Request, Response } from 'express'
import Portfolio from '../../../models/Portfolio'
import Tenant from '../../../models/Tenant'
import User from '../../../models/User/Professional'

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Get user by ID
 *     description: Returns a single user by ID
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
 *         description: User data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: ok data One user
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *       400:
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
export const GetOneUser = async (req: Request, res: Response) => {
  const { id } = req.params

  const user = await User.findOne({ _id: id }, null, {
    lean: true,
  }).populate('events')

  if (!user) {
    return res.status(400).json({
      message: 'Usuário não encontrado',
    })
  }

  let tenant
  if (user.tenantId) {
    tenant = await Tenant.findOne(
      { tenantId: user.tenantId },
      {
        bannerImageUrl: true,
        tenantId: true,
        businessName: true,
        address: true,
      },
      { autopopulate: false, lean: true },
    )
  }

  let portfolio
  if (user.scope == 'professional') {
    portfolio = await Portfolio.findOne(
      {
        professional: user._id,
        tenantId: user.tenantId,
      },
      null,
      { autopopulate: false, lean: true },
    )
  }

  const { password, ...rest } = user
  res.status(200).json({
    message: `ok data One user`,
    user: { ...rest, ...tenant, portfolio },
  })
}
