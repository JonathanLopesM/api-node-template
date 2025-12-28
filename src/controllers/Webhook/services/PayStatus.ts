import { Request, Response, NextFunction } from 'express'
import { efipay } from '../../../config/efipay'
import Tenant from '../../../models/Tenant'
import { config } from '../../../config'

export const PayStatus = async (req: Request, res: Response) => {
  const {
    body: { notification },
  } = req || {}

  try {
    const notifications = await efipay.getNotification({ token: notification })

    if (notifications.data.length) {
      const notify = notifications.data.find(
        (not) => not.status.current === 'paid'
      )
      if (notify && notify?.custom_id) {
        const [tenantId, planId, userId] = notify?.custom_id.split('_')
        const featuresPlan = config.FEATURES.find((features: any) =>
          features.hasOwnProperty(planId.toString())
        )

        await Tenant.updateOne(
          { tenantId: tenantId },
          {
            $set: {
              hasPaid: true,
              'payment.status': notify.status.current,
              features: featuresPlan,
            },
          }
        )
      }
    }

    return res.status(200).json({
      message: 'Status atualizado',
    })
  } catch (error) {
    return res.status(400).json({
      message: 'Ocorreu um erro ao processar webhook',
      details: error,
    })
  }
}
