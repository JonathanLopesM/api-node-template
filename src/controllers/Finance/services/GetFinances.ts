import { Request, Response } from 'express'
import Finance from '../../../models/Finance'

export const GetFinances = async (req: Request, res: Response) => {
  const tenantId = req.tenantId
  const { registerId, status, professionalId, startDate, endDate } = req.query

  if (!tenantId) {
    return res.status(400).json({ message: 'Tenant ID é obrigatório' })
  }

  // Build filter query
  const filter: any = { tenantId }

  if (registerId) {
    filter.registerId = registerId
  }

  if (status) {
    filter.status = status
  }

  if (professionalId) {
    filter.professionalId = professionalId
  }

  if (startDate || endDate) {
    filter.createdAt = {}
    if (startDate) {
      filter.createdAt.$gte = new Date(startDate as string)
    }
    if (endDate) {
      const end = new Date(endDate as string)
      end.setHours(23, 59, 59, 999)
      filter.createdAt.$lte = end
    }
  }

  const finances = await Finance.find(filter)
    .populate(
      'appointmentId',
      'name cellphone startDateTime endDateTime services',
    )
    .populate('professionalId', 'name email')
    .populate('registerId', 'name openedAt')
    .sort({ createdAt: -1 })

  res.status(200).json({
    message: 'Registros financeiros encontrados',
    finances,
  })
}
