import { Request, Response } from 'express'
import Tenant from '../../../models/Tenant'
import User from '../../../models/User/Professional'

/**
 * @swagger
 * /editUser/{id}:
 *   get:
 *     summary: Get professional for editing
 *     description: Returns professional data for editing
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
 *         description: Professional data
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
export const GetEditProfessional = async (req: Request, res: Response) => {
  const { id } = req.params

  const user = await User.findOne(
    { _id: id },
    {
      name: true,
      active: true,
      tenantId: true,
      profileImage: true,
      bio: true,
      cellphone: true,
      description: true,
      email: true,
      units: true,
    },
    {
      lean: true,
    },
  ).populate([{ path: 'events' }, { path: 'units' }])

  if (!user) {
    return res.status(400).json({
      message: 'Usuário não encontrado',
    })
  }

  let tenant
  if (user.tenantId) {
    tenant = await Tenant.findOne(
      { tenantId: user.tenantId },
      { bannerImageUrl: true, tenantId: true },
      { autopopulate: false, lean: true },
    )
  }

  const { password, ...rest } = user
  // if (user) delete user.
  res.status(200).json({
    message: `ok data One user`,
    user: { ...rest, ...tenant },
  })
}
