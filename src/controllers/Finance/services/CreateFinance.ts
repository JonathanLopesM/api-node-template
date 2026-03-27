import { Request, Response } from 'express'
import Appointment from '../../../models/Appointment'
import Finance from '../../../models/Finance'
import Register from '../../../models/Register'

export const CreateFinance = async (req: Request, res: Response) => {
  const {
    appointmentId,
    amount,
    commissionAmount,
    professionalId,
    paymentMethod,
  } = req.body
  const tenantId = req.tenantId

  if (!tenantId) {
    return res.status(400).json({ message: 'Tenant ID é obrigatório' })
  }

  if (!appointmentId) {
    return res.status(400).json({ message: 'ID do agendamento é obrigatório' })
  }

  if (!amount || amount <= 0) {
    return res
      .status(400)
      .json({ message: 'Valor é obrigatório e deve ser maior que zero' })
  }

  // Validate appointment exists and belongs to tenant
  const appointment = await Appointment.findOne({
    _id: appointmentId,
    tenantId,
  })

  if (!appointment) {
    return res.status(404).json({ message: 'Agendamento não encontrado' })
  }

  // Check if finance record already exists for this appointment
  const existingFinance = await Finance.findOne({
    appointmentId,
    tenantId,
  })

  if (existingFinance) {
    return res
      .status(400)
      .json({
        message: 'Já existe um registro financeiro para este agendamento',
      })
  }

  // Get the currently open register for this tenant
  const openRegister = await Register.findOne({
    tenantId,
    status: 'open',
  })

  if (!openRegister) {
    return res
      .status(400)
      .json({
        message:
          'Não há caixa aberto. Abra um caixa antes de registrar transações',
      })
  }

  // Create finance record
  const finance = new Finance({
    tenantId,
    appointmentId,
    registerId: openRegister._id,
    amount,
    commissionAmount: commissionAmount || 0,
    professionalId: professionalId || appointment.professional,
    status: 'pending',
    paymentMethod: paymentMethod || 'cash',
  })

  await finance.save()

  res.status(201).json({
    message: 'Registro financeiro criado com sucesso',
    finance,
  })
}
