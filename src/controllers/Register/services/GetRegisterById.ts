import { Request, Response } from 'express'
import Register from '../../../models/Register'

export const GetRegisterById = async (req: Request, res: Response) => {
  const tenantId = req.tenantId

  if (!tenantId) {
    return res.status(400).json({ message: 'Tenant ID é obrigatório' })
  }

  // Get the currently open register
  const register = await Register.findOne({
    tenantId,
    status: 'open',
  })
    .populate('openedBy', 'name email')
    .populate('closedBy', 'name email')

  if (!register) {
    return res.status(404).json({ message: 'Nenhum caixa aberto encontrado' })
  }

  res.status(200).json({
    message: 'Caixa atual encontrado',
    register,
  })
}
