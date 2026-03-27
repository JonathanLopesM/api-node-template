import { Request, Response } from 'express'
import Finance from '../../../models/Finance'
import Register from '../../../models/Register'

export const CloseRegister = async (req: Request, res: Response) => {
  const tenantId = req.tenantId
  const userId = (req.user as any)?._id

  if (!tenantId) {
    return res.status(400).json({ message: 'Tenant ID é obrigatório' })
  }

  if (!userId) {
    return res.status(400).json({ message: 'Usuário não autenticado' })
  }

  // Find the currently open register
  const openRegister = await Register.findOne({
    tenantId,
    status: 'open',
  })

  if (!openRegister) {
    return res.status(400).json({ message: 'Não há caixa aberto para fechar' })
  }

  // Calculate totals from finance records
  const finances = await Finance.find({
    registerId: openRegister._id,
    tenantId,
  })

  let totalRevenue = 0
  let totalCash = 0
  let totalCard = 0
  let totalPix = 0
  let totalServices = 0

  finances.forEach((finance) => {
    if (finance.status === 'paid') {
      totalRevenue += finance.amount
      totalServices += 1

      switch (finance.paymentMethod) {
        case 'cash':
          totalCash += finance.amount
          break
        case 'card':
          totalCard += finance.amount
          break
        case 'pix':
          totalPix += finance.amount
          break
      }
    }
  })

  // Calculate closing balance (opening balance + total revenue)
  const closingBalance = openRegister.openingBalance + totalRevenue

  // Close the register
  openRegister.status = 'closed'
  openRegister.closedBy = userId
  openRegister.closedAt = new Date()
  openRegister.closingBalance = closingBalance

  await openRegister.save()

  const summary = {
    totalRevenue,
    totalCash,
    totalCard,
    totalPix,
    totalServices,
    openingBalance: openRegister.openingBalance,
    closingBalance,
  }

  res.status(200).json({
    message: 'Caixa fechado com sucesso',
    register: openRegister,
    summary,
  })
}
