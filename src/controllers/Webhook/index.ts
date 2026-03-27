import { Router } from 'express'
import { ConfirmManualPayment } from './services/ManualStatus'
import { PayStatus } from './services/PayStatus'
import { ConnectionStatus } from './services/evolution/QrCode'

const router = Router()

/**
 * @swagger
 * /webhook/paystatus:
 *   post:
 *     summary: Payment status webhook
 *     description: Receives payment status notifications from EfiPay and updates tenant payment status
 *     tags: [Webhooks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               notification:
 *                 type: string
 *                 description: Notification token from EfiPay
 *             example:
 *               notification: "abc123def456"
 *     responses:
 *       200:
 *         description: Payment status updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Status atualizado
 *       400:
 *         description: Error processing webhook
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               message: Ocorreu um erro ao processar webhook
 *               details: {}
 */
router.post('/paystatus', PayStatus)

/**
 * @swagger
 * /webhook/paystatus/{chargeId}:
 *   get:
 *     summary: Confirm manual payment
 *     description: Manually confirms a payment by charge ID
 *     tags: [Webhooks]
 *     parameters:
 *       - in: path
 *         name: chargeId
 *         required: true
 *         schema:
 *           type: string
 *         description: Charge ID from EfiPay
 *     responses:
 *       200:
 *         description: Payment confirmed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Cobrança atualizada
 *                 response:
 *                   type: object
 *       500:
 *         description: Error confirming payment
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/paystatus/:chargeId', ConfirmManualPayment)

// Evolutions

/**
 * @swagger
 * /webhook/evolution/status:
 *   post:
 *     summary: Evolution API connection status webhook
 *     description: Receives connection status updates from Evolution API (WhatsApp)
 *     tags: [Webhooks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EvolutionWebhook'
 *           example:
 *             event: "connection.update"
 *             instance: "tenant_123_abc"
 *             state: "open"
 *             data:
 *               state: "open"
 *     responses:
 *       200:
 *         description: Webhook processed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: string
 *               example: ""
 */
router.post('/evolution/status', ConnectionStatus)

export default router
