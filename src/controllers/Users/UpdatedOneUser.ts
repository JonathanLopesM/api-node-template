import User from '../../models/User/Professional'
import { Request, Response } from 'express'

export const UpdatedOneUser = async (req: Request, res: Response) => {
  const { id } = req.params
  const { body } = req || {}
  let response
  try {
    const user = await User.findOne({ _id: id })

    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado' })
    }

    if (body?.password && !body?.password.length) {
      delete body?.password
    }
    const data = {
      ...user.toObject(),
      ...body,
    }

    if (user) {
      response = await User.findByIdAndUpdate({ _id: id }, data, {
        new: true,
        runValidators: true,
      })
    }

    return res.status(200).json({
      message: `Updated data One user ${id}`,
      response,
    })
  } catch (error) {
    res.status(400).json({
      message: 'Ocorreu um erro ao atualizar o usuário',
    })
  }
}
