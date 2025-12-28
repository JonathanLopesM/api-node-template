import User from '../../models/User/Professional'
import { Request, Response } from 'express'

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
    { autopopulate: true, lean: true }
  )

  res.status(200).json({ message: 'ok data users ', response })
}
