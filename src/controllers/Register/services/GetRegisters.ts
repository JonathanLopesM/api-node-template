import { Request, Response } from 'express'
import Register from '../../../models/Register'

export const GetRegisters = async (req: Request, res: Response) => {
  const tenantId = req.tenantId
  const { status, startDate, endDate } = req.query

  if (!tenantId) {
    return res.status(400).json({ message: 'Tenant ID é obrigatório' })
  }

  // Build filter query
  const filter: any = { tenantId }

  if (status) {
    filter.status = status
  }

  if (startDate || endDate) {
    filter.openedAt = {}
    if (startDate) {
      filter.openedAt.$gte = new Date(startDate as string)
    }
    if (endDate) {
      const end = new Date(endDate as string)
      end.setHours(23, 59, 59, 999)
      filter.openedAt.$lte = end
    }
  }

  const registers = await Register.find(filter)
    .populate('openedBy', 'name email')
    .populate('closedBy', 'name email')
    .sort({ openedAt: -1 })

  res.status(200).json({
    message: 'Caixas encontrados',
    registers,
  })
}
