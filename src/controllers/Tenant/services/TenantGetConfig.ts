/**
 * @swagger
 * /configAccount:
 *   get:
 *     summary: Get tenant configuration
 *     description: Returns tenant configuration, events, and professionals
 *     tags: [Tenant]
 *     security:
 *       - ApiKeyAuth: []
 *     responses:
 *       200:
 *         description: Tenant configuration
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Dados retornados
 *                 data:
 *                   type: object
 *                   properties:
 *                     tenantConfig:
 *                       $ref: '#/components/schemas/Tenant'
 *                     events:
 *                       type: array
 *                       items:
 *                         type: object
 *                     professionals:
 *                       type: array
 *                       items:
 *                         type: object
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

import { Request, Response } from 'express'

import Events from '../../../models/Events'
import Tenant from '../../../models/Tenant'
import Professional from '../../../models/User/Professional'

export const TenantGetConfig = async (req: Request, res: Response) => {
  const tenantConfig = await Tenant.findOne({ tenantId: req.tenantId }, null, {
    lean: true,
  })

  const events = await Events.find({ tenantId: req.tenantId }, null, {
    lean: true,
  })
  const professionals = await Professional.find(
    { tenantId: req.tenantId },
    { name: true },
    { lean: true },
  )
  res.status(200).json({
    message: 'Dados retornados ',
    data: { tenantConfig, events, professionals },
  })
}
