import { Request, Response } from 'express'
import Finance from '../../../models/Finance'

export const UpdateFinanceStatus = async (req: Request, res: Response) => {
  const { id } = req.params
  const { status, paymentMethod } = req.body
  const tenantId = req.tenantId

  if (!tenantId) {
    return res.status(400).json({ message: 'Tenant ID é obrigatório' })
  }

  if (!status) {
    return res.status(400).json({ message: 'Status é obrigatório' })
  }

  // Validate status
  const validStatuses = ['pending', 'paid', 'cancelled']
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ message: 'Status inválido' })
  }

  const finance = await Finance.findOne({
    _id: id,
    tenantId,
  })

  if (!finance) {
    return res
      .status(404)
      .json({ message: 'Registro financeiro não encontrado' })
  }

  // Update status
  finance.status = status

  // If marking as paid, set paidAt timestamp
  if (status === 'paid' && finance.status !== 'paid') {
    finance.paidAt = new Date()
  }

  // Update payment method if provided
  if (paymentMethod) {
    const validMethods = ['cash', 'card', 'pix', 'other']
    if (!validMethods.includes(paymentMethod)) {
      return res.status(400).json({ message: 'Método de pagamento inválido' })
    }
    finance.paymentMethod = paymentMethod
  }

  await finance.save()

  res.status(200).json({
    message: 'Status atualizado com sucesso',
    finance,
  })
}
