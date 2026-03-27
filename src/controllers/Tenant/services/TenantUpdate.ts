/**
 * @swagger
 * /configAccount/{tenantId}:
 *   patch:
 *     summary: Update tenant configuration
 *     description: Updates tenant configuration
 *     tags: [Tenant]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: path
 *         name: tenantId
 *         required: true
 *         schema:
 *           type: string
 *         description: Tenant ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateTenantRequest'
 *     responses:
 *       200:
 *         description: Tenant updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Configurações da conta atualizada
 *       400:
 *         description: Update error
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
import { timezoneByStateBR } from '../../../lib/statics'
import Tenant from '../../../models/Tenant'

export const TenantUpdate = async (req: any, res: any) => {
  const { tenantId } = req.params || {}
  const { body } = req || {}

  try {
    if (body?.address?.state) {
      const state = body.address.state as keyof typeof timezoneByStateBR
      body.address.timezone = timezoneByStateBR[state]
    }
    await Tenant.updateOne({ tenantId: tenantId }, { $set: body })

    return res.status(200).json({
      message: 'Configurações da conta atualizada',
    })
  } catch (error) {
    res.status(400).json({
      message: 'Ocorreu um erro ao tentar atualizar os dados da conta',
    })
  }
}
