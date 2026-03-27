import { Router } from 'express'
import { CompleteAppointment } from './services/CompleteAppointment'
import { VerifyUserAppointment } from './services/VerifyUserAppointment'

const router = Router()

/**
 * @swagger
 * /appointments/verifyUser:
 *   get:
 *     summary: Verify user for appointments
 *     description: Verifies if a user exists by cellphone for appointments
 *     tags: [Appointments]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: query
 *         name: cellphone
 *         required: true
 *         schema:
 *           type: string
 *         description: User cellphone number
 *     responses:
 *       200:
 *         description: User verification result
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Usuário encontrado
 *                 cellphone:
 *                   type: string
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/verifyUser', VerifyUserAppointment)

/**
 * @swagger
 * /appointments/{id}/complete:
 *   post:
 *     summary: Complete an appointment
 *     description: Marks an appointment as completed and creates a finance record
 *     tags: [Appointments]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Appointment ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CompleteAppointmentRequest'
 *     responses:
 *       200:
 *         description: Appointment completed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Agendamento completado com sucesso
 *                 appointment:
 *                   $ref: '#/components/schemas/Appointment'
 *                 finance:
 *                   $ref: '#/components/schemas/Finance'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Appointment not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/:id/complete', CompleteAppointment)

export default router
