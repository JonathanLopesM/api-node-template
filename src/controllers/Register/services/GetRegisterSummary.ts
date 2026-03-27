import { Request, Response } from 'express'
import Finance from '../../../models/Finance'
import Register from '../../../models/Register'

export const GetRegisterSummary = async (req: Request, res: Response) => {
  const { id } = req.params
  const tenantId = req.tenantId

  if (!tenantId) {
    return res.status(400).json({ message: 'Tenant ID é obrigatório' })
  }

  const register = await Register.findOne({
    _id: id,
    tenantId,
  })

  if (!register) {
    return res.status(404).json({ message: 'Caixa não encontrado' })
  }

  // Calculate totals from finance records
  const finances = await Finance.find({
    registerId: register._id,
    tenantId,
  })

  let totalRevenue = 0
  let totalCash = 0
  let totalCard = 0
  let totalPix = 0
  let totalOther = 0
  let totalServices = 0
  let totalPending = 0
  let totalPaid = 0
  let totalCancelled = 0

  finances.forEach((finance) => {
    if (finance.status === 'paid') {
      totalRevenue += finance.amount
      totalPaid += 1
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
        case 'other':
          totalOther += finance.amount
          break
      }
    } else if (finance.status === 'pending') {
      totalPending += 1
    } else if (finance.status === 'cancelled') {
      totalCancelled += 1
    }
  })

  const summary = {
    register: {
      id: register._id,
      name: register.name,
      status: register.status,
      openedAt: register.openedAt,
      closedAt: register.closedAt,
      openingBalance: register.openingBalance,
      closingBalance: register.closingBalance,
    },
    totals: {
      totalRevenue,
      totalCash,
      totalCard,
      totalPix,
      totalOther,
      totalServices,
    },
    statusCounts: {
      totalPaid,
      totalPending,
      totalCancelled,
    },
  }

  res.status(200).json({
    message: 'Resumo do caixa',
    summary,
  })
}
