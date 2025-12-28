import Tenant from '../../models/Tenant'
import User from '../../models/User/Professional'
import { Request, Response } from 'express'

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
    }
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
      { autopopulate: false, lean: true }
    )
  }

  const { password, ...rest } = user
  // if (user) delete user.
  res.status(200).json({
    message: `ok data One user`,
    user: { ...rest, ...tenant },
  })
}
