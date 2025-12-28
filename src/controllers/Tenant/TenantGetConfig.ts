import { Request, Response } from 'express'

import Tenant from '../../models/Tenant'
import Events from '../../models/Events'
import Professional from '../../models/User/Professional'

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
    { lean: true }
  )
  res.status(200).json({
    message: 'Dados retornados ',
    data: { tenantConfig, events, professionals },
  })
}
