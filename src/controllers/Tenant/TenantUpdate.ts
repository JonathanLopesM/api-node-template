import { timezoneByStateBR } from '../../lib/statics'
import Tenant from '../../models/Tenant'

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
