import { Request, Response } from 'express'
import Finance from '../../../models/Finance'

export const GetFinanceById = async (req: Request, res: Response) => {
  const { id } = req.params
  const tenantId = req.tenantId

  if (!tenantId) {
    return res.status(400).json({ message: 'Tenant ID é obrigatório' })
  }

  const finance = await Finance.findOne({
    _id: id,
    tenantId,
  })
    .populate(
      'appointmentId',
      'name cellphone startDateTime endDateTime services',
    )
    .populate('professionalId', 'name email')
    .populate('registerId', 'name openedAt closedAt status')

  if (!finance) {
    return res
      .status(404)
      .json({ message: 'Registro financeiro não encontrado' })
  }

  res.status(200).json({
    message: 'Registro financeiro encontrado',
    finance,
  })
}
