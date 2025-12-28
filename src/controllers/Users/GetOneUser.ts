import Portfolio from '../../models/Portfolio'
import Tenant from '../../models/Tenant'
import User from '../../models/User/Professional'
import { Request, Response } from 'express'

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
      { autopopulate: false, lean: true }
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
      { autopopulate: false, lean: true }
    )
  }

  const { password, ...rest } = user
  res.status(200).json({
    message: `ok data One user`,
    user: { ...rest, ...tenant, portfolio },
  })
}
