import { Request, Response } from 'express'
import mongoose from 'mongoose'
import Appointment from '../../../models/Appointment'
import Event from '../../../models/Events'
import Finance from '../../../models/Finance'
import Register from '../../../models/Register'

export const CompleteAppointment = async (req: Request, res: Response) => {
  const { id } = req.params
  const { paymentMethod } = req.body
  const tenantId = req.tenantId

  if (!tenantId) {
    return res.status(400).json({ message: 'Tenant ID é obrigatório' })
  }

  // Find the appointment
  const appointment = await Appointment.findOne({
    _id: id,
    tenantId,
  }).populate('services')

  if (!appointment) {
    return res.status(404).json({ message: 'Agendamento não encontrado' })
  }

  // Check if appointment is already completed
  if (appointment.status === 1) {
    return res.status(400).json({ message: 'Agendamento já foi atendido' })
  }

  // Check if appointment is cancelled or removed
  if ([2, 3, 4].includes(appointment.status)) {
    return res
      .status(400)
      .json({ message: 'Agendamento não pode ser completado' })
  }

  // Calculate total amount from services
  let totalAmount = 0
  if (appointment.services && appointment.services.length > 0) {
    const serviceIds = appointment.services.map((s: any) => s._id || s)
    const services = await Event.find({
      _id: { $in: serviceIds },
      tenantId,
    })

    services.forEach((service) => {
      const price = parseFloat(
        service.price?.replace(/[^\d.,]/g, '').replace(',', '.') || '0',
      )
      totalAmount += price
    })
  }

  // Get the currently open register
  const openRegister = await Register.findOne({
    tenantId,
    status: 'open',
  })

  if (!openRegister) {
    return res.status(400).json({
      message:
        'Não há caixa aberto. Abra um caixa antes de completar agendamentos',
    })
  }

  // Start a session for atomic operations
  const session = await mongoose.startSession()
  session.startTransaction()

  try {
    // Update appointment status to attended (1)
    appointment.status = 1
    appointment.totalAmount = totalAmount
    await appointment.save({ session })

    // Create finance record
    const finance = new Finance({
      tenantId,
      appointmentId: appointment._id,
      registerId: openRegister._id,
      amount: totalAmount,
      professionalId: appointment.professional,
      status: 'pending',
      paymentMethod: paymentMethod || 'cash',
    })

    await finance.save({ session })

    await session.commitTransaction()

    res.status(200).json({
      message: 'Agendamento completado com sucesso',
      appointment,
      finance,
    })
  } catch (error) {
    await session.abortTransaction()
    throw error
  } finally {
    session.endSession()
  }
}
