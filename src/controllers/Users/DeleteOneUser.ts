import User from '../../models/User/Professional'
import { Request, Response } from 'express'

export const DeleteOneUser = async (req: Request, res: Response) => {
  const { id } = req.params

  const response = await User.findOneAndDelete({ _id: id })

  res.status(200).json({ message: `Delete One user ${id}, user: ${response}` })
}
