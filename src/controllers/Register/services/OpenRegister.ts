import { Request, Response } from 'express'
import Register from '../../../models/Register'

export const OpenRegister = async (req: Request, res: Response) => {
  const { name, openingBalance } = req.body
  const tenantId = req.tenantId
  const userId = (req.user as any)?._id

  if (!tenantId) {
    return res.status(400).json({ message: 'Tenant ID é obrigatório' })
  }

  if (!userId) {
    return res.status(400).json({ message: 'Usuário não autenticado' })
  }

  // Check if there's already an open register for this tenant
  const existingOpenRegister = await Register.findOne({
    tenantId,
    status: 'open',
  })

  if (existingOpenRegister) {
    return res.status(400).json({
      message:
        'Já existe um caixa aberto. Feche o caixa atual antes de abrir um novo',
    })
  }

  // Create new register
  const register = new Register({
    tenantId,
    name: name || 'Caixa Principal',
    openedBy: userId,
    openedAt: new Date(),
    status: 'open',
    openingBalance: openingBalance || 0,
  })

  await register.save()

  res.status(201).json({
    message: 'Caixa aberto com sucesso',
    register,
  })
}
